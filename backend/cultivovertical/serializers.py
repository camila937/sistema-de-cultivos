from rest_framework import serializers
from .models import *
from django.contrib.auth.hashers import make_password

class UsuariosSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuarios
        fields = ["idusuario", "nombre", "apellidos", "telefono", "nomusuario", "contrasena"]
        extra_kwargs = { "contrasena": { "write_only": True } }

    def create(self, validated_data):
        validated_data["contrasena"] = make_password(validated_data["contrasena"])
        return super().create(validated_data)

class BitacoraSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bitacora
        fields = '__all__'
