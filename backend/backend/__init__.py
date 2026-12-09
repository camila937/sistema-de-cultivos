import pymysql

pymysql.install_as_MySQLdb()

# Truco avanzado: Hackeamos la función de Django que revisa la versión de la base de datos
from django.db.backends.base.base import BaseDatabaseWrapper

# Guardamos la función original por seguridad
original_check = BaseDatabaseWrapper.check_database_version_supported

def bypass_check(self):
    # En lugar de lanzar el error, le decimos a Django que todo está perfecto
    return

# Reemplazamos la función de validación por nuestro truco
BaseDatabaseWrapper.check_database_version_supported = bypass_check
