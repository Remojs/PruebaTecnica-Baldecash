# Prueba Técnica Baldecash

Este repositorio contiene la implementación del proyecto para Baldecash. Aquí encontrarás el código fuente y las instrucciones básicas para ponerlo en marcha. La documentación interna (contextos, guías de IA y MD de planificación) se gestiona por separado y **no** se incluye en este repositorio.

---

## Descripción general

Aplicación web Fullstack para la gestión de usuarios con roles diferenciados:

* **Autenticación**: Login con correo y contraseña.
* **Gestión de usuarios**: Listado, creación, edición y eliminación lógica.
* **Roles**: Administrador (CRUD completo) y Revisor (solo lectura).
* **Envío de credenciales**: Email automático al crear usuarios.

El enfoque ha sido aplicar buenas prácticas de arquitectura limpia, modularidad y calidad de código.

---

## Tecnologías principales

* **Backend**: Laravel 10 + PHP 8 + MySQL 8
* **Frontend**: Nuxt 3 (Vue 3, Composition API) + Tailwind CSS + Pinia
* **Testing**: PHPUnit (backend) y Vitest (frontend)
* **CI/CD**: GitHub Actions para lint, tests y build

---

## Estructura del repositorio

```
├── README.md                ← Este archivo
├── src/                     ← Código fuente (Laravel + Nuxt)
│   ├── backend/             
│   └── frontend/
├── docs/                    ← Documentación en desarrollo
│   └── (próximos manuales)
└── tests/                   ← Tests de backend y frontend
```

---

## Primeros pasos

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/tu-usuario/tu-repo.git
   cd tu-repo
   ```
2. Copiar variables de entorno:

   ```bash
   cp .env.example .env
   ```
3. Instalar dependencias backend:

   ```bash
   composer install
   ```
4. Instalar dependencias frontend:

   ```bash
   npm install
   ```
5. Configurar base de datos MySQL en `.env`.
6. Ejecutar migraciones y seeders:

   ```bash
   php artisan migrate --seed
   ```
7. Iniciar servidor Laravel:

   ```bash
   php artisan serve
   ```
8. Iniciar servidor Nuxt:

   ```bash
   npm run dev
   ```

---

## Cómo contribuir

* *Código*: sigue las convenciones PSR-12 en backend y ESLint/Prettier en frontend.
* *Commits*: hazlos atómicos y descriptivos.
* *Pull Requests*: asegúrate de que pasen todos los tests antes de solicitar revisión.

---

## Documentación adicional

Toda la documentación de diseño, guías de arquitectura y planificación está fuera de este repo y se irá integrando en la carpeta `docs/` conforme avance el proyecto.

---

> ¡Manos a la obra! 🛠️
> Ve completando las secciones en `docs/` a medida que implementas funcionalidades.
