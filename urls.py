from django.urls import path
from . import views

urlpatterns = [
   
    path('', views.test, name='test'),
    path('tpms/', views.tpms, name='tpms'),

]
