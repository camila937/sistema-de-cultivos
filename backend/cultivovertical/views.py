from django.shortcuts import render
from rest_framework import viewsets, status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth.hashers import check_password, make_password
from .models import *
from .serializers import *


class RegistroUsuarioView(APIView):
    def post(self, request):
        data = request.data
        if Usuarios.objects.filter(nomusuario=data.get("nomusuario")).exists():
            return Response(
                {"error": "El nombre de usuario ya existe"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        nuevo_usuario = Usuarios.objects.create(
            nombre=data.get("nombre"),
            apellidos=data.get("apellidos"),
            telefono=data.get("telefono"),
            nomusuario=data.get("nomusuario"),
            contrasena=make_password(data.get("contrasena")),
        )
        serializer = UsuariosSerializer(nuevo_usuario)
        return Response(
            {"message": "Usuario registrado con éxito", "user": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class LoginUsuarioView(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")
        try:
            user = Usuarios.objects.get(nomusuario=username)
            if check_password(password, user.contrasena):
                serializer = UsuariosSerializer(user)
                return Response(
                    {"message": "Inicio de sesion exitoso", "user": serializer.data},
                    status=status.HTTP_200_OK,
                )
            else:
                return Response(
                    {"error": "Contraseña incorrecta"},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        except Usuarios.DoesNotExist:
            return Response(
                {"error": "El usuario no existe"}, status=status.HTTP_404_NOT_FOUND
            )


class BitacoraViewSet(viewsets.ModelViewSet):
    queryset = Bitacora.objects.all().order_by("-id")
    serializer_class = BitacoraSerializer
