const { PDFDocument } = require('pdf-lib');
const fs = require('fs');

async function run() {
  const pdfBytes = fs.readFileSync('C:/Dashboard/TPMS_Datasheet_ShrotiTelecom.pdf');
  const pdfDoc = await PDFDocument.load(pdfBytes);
  
  const logoBytes = fs.readFileSync('c:/Portfolio/portfolio/portfolio_app/tpms_dashboard/src/assets/images/logo.png');
  const logoImage = await pdfDoc.embedPng(logoBytes);
  
  const pages = pdfDoc.getPages();
  for (const page of pages) {
    const { width, height } = page.getSize();
    
    // Scale logo to fit well as a watermark (e.g., 60% of page width)
    const maxWidth = width * 0.6;
    const scaleFactor = maxWidth / logoImage.width;
    const scaledWidth = logoImage.width * scaleFactor;
    const scaledHeight = logoImage.height * scaleFactor;

    page.drawImage(logoImage, {
      x: width / 2 - scaledWidth / 2,
      y: height / 2 - scaledHeight / 2,
      width: scaledWidth,
      height: scaledHeight,
      opacity: 0.15,
    });
  }
  
  const pdfBytesOut = await pdfDoc.save();
  fs.writeFileSync('C:/Dashboard/TPMS_Datasheet_Watermarked.pdf', pdfBytesOut);
  console.log('Done');
}

run().catch(err => console.error(err));
