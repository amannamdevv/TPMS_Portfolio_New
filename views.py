from django.shortcuts import render

def test(request):
    return render(request, 'test.html')
    
def tpms(request):
    return render(request, 'tpms.html')