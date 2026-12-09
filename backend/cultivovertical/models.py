from django.db import models

class Usuarios(models.Model):
    idusuario = models.AutoField(primary_key=True)
    nombre = models.CharField(unique=True, max_length=100)
    apellidos = models.CharField(unique=True, max_length=150)
    telefono = models.CharField(max_length=10)
    nomusuario = models.CharField(max_length=50)
    contrasena = models.CharField(max_length=150)

    class Meta:
        managed = False
        db_table = 'usuarios'

class Bitacora(models.Model):
    id = models.AutoField(primary_key=True)
    fecha = models.DateField(auto_now_add=True)
    cultivo = models.CharField(max_length=50)
    estado = models.CharField(max_length=50)
    nota = models.CharField(max_length=255)

    class Meta:
        managed = False
        db_table = 'bitacora'
