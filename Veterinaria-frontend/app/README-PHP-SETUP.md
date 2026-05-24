# 🐾 PetCare - Configuración con PHP + MySQL

Este documento explica cómo conectar el frontend de PetCare con tu backend en PHP y MySQL.

---

## 📁 Estructura de Archivos

```
app/
├── api/                    # Archivos PHP de la API
│   ├── config.php         # Configuración de base de datos
│   ├── doctores.php       # API CRUD de doctores
│   ├── citas.php          # API CRUD de citas
│   ├── mascotas.php       # API CRUD de mascotas
│   └── database.sql       # Script para crear la base de datos
├── src/
│   ├── lib/
│   │   └── api.ts         # Configuración del frontend para la API
│   └── pages/
│       ├── Doctores.tsx   # Página de doctores (conectada a API)
│       ├── Citas.tsx      # Página de citas (conectada a API)
│       └── Mascotas.tsx   # Página de mascotas (conectada a API)
```

---

## 🗄️ Paso 1: Configurar la Base de Datos MySQL

### 1.1 Crear la base de datos

Abre **phpMyAdmin** o la línea de comandos de MySQL y ejecuta el script:

```bash
# Usando la línea de comandos
mysql -u root -p < api/database.sql
```

O copia y pega el contenido de `api/database.sql` en phpMyAdmin.

### 1.2 Estructura de tablas creadas

- **doctores**: id, nombre, apellido, especialidad, email, telefono, horario
- **citas**: id, mascota, dueno, doctor, fecha, hora, motivo, estado
- **mascotas**: id, nombre, especie, raza, edad, peso, dueno, telefono, ultima_visita

---

## ⚙️ Paso 2: Configurar la API PHP

### 2.1 Editar configuración de la base de datos

Abre el archivo `api/config.php` y modifica los datos de conexión:

```php
define('DB_HOST', 'localhost');          // Servidor de base de datos
define('DB_USER', 'root');               // Tu usuario de MySQL
define('DB_PASS', '');                   // Tu contraseña de MySQL
define('DB_NAME', 'veterinaria');        // Nombre de la base de datos
```

### 2.2 Ubicar los archivos PHP en tu servidor

Copia la carpeta `api/` a tu servidor web (XAMPP, WAMP, etc.):

```
# Para XAMPP (Windows)
C:\xampp\htdocs\veterinaria\api\

# Para XAMPP (Mac/Linux)
/Applications/XAMPP/htdocs/veterinaria/api/
```

Estructura final:
```
htdocs/veterinaria/
├── api/
│   ├── config.php
│   ├── doctores.php
│   ├── citas.php
│   └── mascotas.php
```

---

## 🌐 Paso 3: Configurar el Frontend

### 3.1 Editar la URL de la API

Abre `src/lib/api.ts` y modifica la URL base:

```typescript
// Cambia esta URL a la ubicación de tu API PHP
export const API_BASE_URL = 'http://localhost/veterinaria/api';
```

Ejemplos según tu configuración:
- `http://localhost/veterinaria/api`
- `http://localhost:8080/veterinaria/api`
- `http://localhost:80/petcare/api`

---

## 🚀 Paso 4: Probar la Conexión

### 4.1 Iniciar el servidor PHP

Asegúrate de que Apache y MySQL estén corriendo en XAMPP/WAMP.

### 4.2 Probar la API directamente

Abre tu navegador y prueba:

```
http://localhost/veterinaria/api/doctores.php
```

Deberías ver un JSON con los doctores de ejemplo.

### 4.3 Iniciar el frontend

```bash
npm run dev
```

---

## 🔧 Solución de Problemas

### Error de CORS (Cross-Origin)

Si ves errores de CORS en la consola del navegador, verifica que los headers estén configurados en `api/config.php`:

```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

### Error de conexión a la base de datos

1. Verifica que MySQL esté corriendo
2. Comprueba usuario y contraseña en `config.php`
3. Asegúrate de que la base de datos `veterinaria` exista

### La tabla no muestra datos

1. Abre las herramientas de desarrollador (F12)
2. Ve a la pestaña "Network" (Red)
3. Recarga la página y verifica las peticiones a la API
4. Revisa la respuesta del servidor

---

## 📋 Endpoints de la API

### Doctores
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `doctores.php` | Obtener todos los doctores |
| GET | `doctores.php?id=1` | Obtener doctor específico |
| POST | `doctores.php` | Crear nuevo doctor |
| PUT | `doctores.php` | Actualizar doctor |
| DELETE | `doctores.php` | Eliminar doctor |

### Citas
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `citas.php` | Obtener todas las citas |
| GET | `citas.php?id=1` | Obtener cita específica |
| POST | `citas.php` | Crear nueva cita |
| PUT | `citas.php` | Actualizar cita |
| DELETE | `citas.php` | Eliminar cita |

### Mascotas
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `mascotas.php` | Obtener todas las mascotas |
| GET | `mascotas.php?id=1` | Obtener mascota específica |
| POST | `mascotas.php` | Crear nueva mascota |
| PUT | `mascotas.php` | Actualizar mascota |
| DELETE | `mascotas.php` | Eliminar mascota |

---

## 📝 Ejemplo de JSON para POST/PUT

### Crear Doctor (POST)
```json
{
  "nombre": "Pedro",
  "apellido": "Gómez",
  "especialidad": "Cardiología",
  "email": "pedro.gomez@petcare.com",
  "telefono": "300-999-8888",
  "horario": "Lun-Vie 10:00-18:00"
}
```

### Actualizar Cita (PUT)
```json
{
  "id": 1,
  "mascota": "Max",
  "dueno": "María González",
  "doctor": "Juan Pérez",
  "fecha": "2024-02-25",
  "hora": "10:00",
  "motivo": "Vacunación anual",
  "estado": "Completada"
}
```

---

## ✅ Checklist de Configuración

- [ ] Base de datos creada en MySQL
- [ ] Tablas creadas con el script SQL
- [ ] Archivos PHP copiados al servidor
- [ ] Configuración de DB actualizada en `config.php`
- [ ] URL de API actualizada en `src/lib/api.ts`
- [ ] Servidor Apache corriendo
- [ ] MySQL corriendo
- [ ] API probada en navegador
- [ ] Frontend compilado sin errores

---

## 🆘 Soporte

Si tienes problemas:

1. Revisa la consola del navegador (F12)
2. Verifica los logs de Apache/MySQL
3. Prueba los endpoints directamente en el navegador
4. Verifica que los archivos PHP tengan permisos de lectura

---

**¡Listo! Tu PetCare ahora está conectado con PHP + MySQL.** 🎉
