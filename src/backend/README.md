# Backend BaldeCash - Laravel 10

API backend para la aplicación BaldeCash desarrollada con Laravel 10, PHP 8 y MySQL 8.

## Características

- **Autenticación**: Laravel Sanctum con roles (Administrador/Revisor)
- **Arquitectura**: Clean Architecture con capas Service/Repository
- **Base de datos**: MySQL 8 con soft deletes
- **Email**: Envío automático de credenciales por correo
- **Testing**: PHPUnit con tests de Feature y Unit
- **Calidad**: Laravel Pint (PSR-12) y tipado estricto

## Instalación

1. **Instalar dependencias**:
```bash
composer install
```

2. **Configurar entorno**:
```bash
cp .env.example .env
php artisan key:generate
```

3. **Configurar base de datos** en `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=baldecash
DB_USERNAME=root
DB_PASSWORD=
```

4. **Ejecutar migraciones y seeders**:
```bash
php artisan migrate --seed
```

5. **Iniciar servidor**:
```bash
php artisan serve
```

## Usuarios por defecto

- **Admin**: admin@baldecash.com / admin123
- **Revisor**: revisor@baldecash.com / revisor123
- **100 usuarios adicionales** generados automáticamente

## API Endpoints

### Autenticación
- `POST /api/login` - Iniciar sesión
- `POST /api/logout` - Cerrar sesión
- `GET /api/me` - Obtener usuario autenticado

### Usuarios (requiere autenticación)
- `GET /api/users` - Listar usuarios (Admin/Revisor)
- `GET /api/users/{id}` - Obtener usuario (Admin/Revisor)
- `POST /api/users` - Crear usuario (Solo Admin)
- `PUT /api/users/{id}` - Actualizar usuario (Solo Admin)
- `DELETE /api/users/{id}` - Eliminar usuario (Solo Admin)

## Testing

```bash
# Ejecutar todos los tests
php artisan test

# Ejecutar tests con coverage
php artisan test --coverage

# Linting de código
./vendor/bin/pint
```

## Estructura del proyecto

```
app/
├── Http/
│   ├── Controllers/          # Controladores API
│   ├── Middleware/           # Middleware personalizado
│   └── Requests/            # Form Requests para validación
├── Models/                  # Modelos Eloquent
├── Repositories/            # Capa de acceso a datos
├── Services/               # Lógica de negocio
└── Mail/                   # Clases de correo

database/
├── migrations/             # Migraciones de BD
├── factories/              # Factories para testing
└── seeders/               # Seeders

tests/
├── Feature/               # Tests de integración
└── Unit/                  # Tests unitarios
```

## Roles y permisos

- **Administrador**: CRUD completo de usuarios
- **Revisor**: Solo lectura de usuarios

La validación de roles se maneja mediante middleware personalizado que verifica el token de Sanctum.
