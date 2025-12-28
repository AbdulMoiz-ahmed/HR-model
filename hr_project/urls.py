"""
URL configuration for hr_project.
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('hr.urls')),
    path('', include('organization.urls')),
]
