from django.shortcuts import redirect
from django.urls import resolve, Resolver404
import logging

logger = logging.getLogger(__name__)

class Redirect404Middleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        
        # If response is 404, redirect to home
        if response.status_code == 404 and not request.path.startswith('/admin/'):
            logger.warning(f"Redirecting 404: {request.path} -> /")
            return redirect('/')
        
        return response