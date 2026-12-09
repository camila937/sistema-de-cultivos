from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LoginUsuarioView, RegistroUsuarioView, BitacoraViewSet

router = DefaultRouter()
router.register(r'bitacora', BitacoraViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('login/', LoginUsuarioView.as_view(), name='login'),
    path('registro/', RegistroUsuarioView.as_view(), name='registro'), # <-- Agrega esta línea
]
