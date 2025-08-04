

## Tecnologías principales

* **Backend**: Laravel 10 + PHP 8 + MySQL 8
* **Frontend**: Nuxt 3 (Vue 3, Composition API) + Tailwind CSS + Pinia
* **Contenedores**: Docker

---


# 📋 Guía de Instalación Paso a Paso - BaldeCash

Esta guía te ayudará a instalar y ejecutar el proyecto BaldeCash completo (Backend Laravel + Frontend Nuxt) en tu máquina local.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalados:

### ✅ Requisitos Obligatorios:
- **Git**: Para clonar el repositorio
- **Docker Desktop**: Para ejecutar los servicios (MySQL, PHP)
- **Node.js** (v18 o superior): Para el frontend
- **PHP** (v8.2 o superior): Para Laravel
- **Composer**: Gestor de dependencias de PHP

### 🔍 Verificar Instalaciones:
```bash
# Verificar versiones instaladas
git --version
docker --version
node --version
php --version
composer --version
```

---

## 🚀 Instalación Paso a Paso

### **Paso 1: Clonar el Repositorio**
```bash
# Clonar el proyecto
git clone https://github.com/Remojs/PruebaTecnica-Baldecash.git

# Navegar al directorio del proyecto
cd PruebaTecnica-Baldecash
```

### **Paso 2: Configurar el Backend (Laravel)**

#### 2.1 Navegar al directorio del backend:
```bash
cd src/backend
```

#### 2.2 Copiar archivo de configuración:
```bash
# Copiar el archivo de ejemplo
cp .env.example .env
```

#### 2.3 Instalar dependencias PHP:
```bash
# Instalar dependencias con Composer
composer install
```

#### 2.4 Generar clave de aplicación:
```bash
# Generar APP_KEY para Laravel
php artisan key:generate
```

### **Paso 3: Configurar el Frontend (Nuxt)**

#### 3.1 Navegar al directorio del frontend:
```bash
# Desde la raíz del proyecto
cd src/frontend
```

#### 3.2 Instalar dependencias Node.js:
```bash
# Instalar dependencias con npm
npm install
```

### **Paso 4: Iniciar Servicios con Docker**

#### 4.1 Volver a la raíz del proyecto:
```bash
# Navegar a la raíz
cd ../..
```

#### 4.2 Iniciar Docker:
```bash
# Construir e iniciar los contenedores
docker-compose up -d

# Verificar que los contenedores estén corriendo
docker-compose ps
```

**Servicios que se ejecutarán:**
- **MySQL**: `localhost:3306`
- **Backend Laravel**: `localhost:8000`

### **Paso 5: Configurar Base de Datos**

#### 5.1 Esperar a que MySQL esté listo:
```bash
# Verificar que MySQL esté corriendo
docker-compose logs mysql
```

#### 5.2 Ejecutar migraciones y seeders:
```bash
# Navegar al backend
cd src/backend

# Ejecutar migraciones
php artisan migrate

# Ejecutar seeders (crear usuarios de prueba)
php artisan db:seed
```

### **Paso 6: Iniciar el Frontend**

#### 6.1 En una nueva terminal, navegar al frontend:
```bash
cd src/frontend
```

#### 6.2 Iniciar servidor de desarrollo:
```bash
# Iniciar Nuxt en modo desarrollo
npm run dev
```

---

## 🌐 Acceso a la Aplicación

Una vez completados todos los pasos:

### **URLs de Acceso:**
- **Frontend (Nuxt)**: http://localhost:3000
- **Backend API (Laravel)**: http://localhost:8000
- **Base de Datos MySQL**: localhost:3306

### **Credenciales de Prueba:**
Después de ejecutar los seeders, tendrás estos usuarios:

#### **Usuario Administrador:**
- **Email**: admin@baldecash.com
- **Contraseña**: password123

#### **Usuario Revisor:**
- **Email**: revisor@baldecash.com
- **Contraseña**: password123

---

## 🔧 Comandos Útiles

### **Docker:**
```bash
# Detener contenedores
docker-compose down

# Ver logs
docker-compose logs

# Reiniciar servicios
docker-compose restart
```

### **Backend (Laravel):**
```bash
# Navegar al backend
cd src/backend

# Limpiar caché
php artisan cache:clear
php artisan config:clear

# Ver rutas API
php artisan route:list

# Ejecutar tests
php artisan test
```

### **Frontend (Nuxt):**
```bash
# Navegar al frontend
cd src/frontend

# Modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar tests
npm run test
```

---

## 🐛 Solución de Problemas Comunes

### **Error: Puerto 3306 ocupado**
```bash
# Verificar qué proceso usa el puerto
netstat -an | findstr :3306

# Cambiar puerto en docker-compose.yml
ports:
  - "3307:3306"  # Usar puerto 3307 en lugar de 3306
```

### **Error: "APP_KEY" no configurada**
```bash
cd src/backend
php artisan key:generate
```

### **Error: Dependencias no instaladas**
```bash
# Backend
cd src/backend
composer install

# Frontend
cd src/frontend
npm install
```

### **Error: Base de datos no conecta**
1. Verificar que MySQL esté corriendo: `docker-compose ps`
2. Verificar configuración en `src/backend/.env`
3. Reiniciar contenedores: `docker-compose restart`

---

## 📚 Próximos Pasos

1. **Explorar la aplicación**: Navega por las diferentes secciones
2. **Revisar el código**: Familiarízate con la estructura
3. **Ejecutar tests**: Asegúrate de que todo funcione correctamente
4. **Personalizar**: Adapta el proyecto a tus necesidades

---

## 📞 Soporte

Si encuentras algún problema durante la instalación:

1. Verifica que todos los requisitos estén instalados
2. Revisa los logs de Docker: `docker-compose logs`
3. Consulta la sección de solución de problemas
4. Revisa la documentación en `docs/`

---








