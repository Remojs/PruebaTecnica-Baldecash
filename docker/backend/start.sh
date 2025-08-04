#!/bin/bash

echo "🚀 Iniciando backend de BaldeCash..."

# Instalar dependencias
composer install --optimize-autoloader --no-dev

# Copiar .env.example a .env si no existe
if [ ! -f .env ]; then
    echo "📝 Copiando archivo .env..."
    cp .env.example .env
fi

# Generar clave de aplicación
echo "🔑 Generando clave de aplicación..."
php artisan key:generate --force

# Configurar permisos
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/

# Crear/reset database y tablas
echo "🗄️ Configurando base de datos..."
php artisan migrate:fresh --force

# Solo crear un usuario admin si no existe
echo "👤 Creando usuario administrador..."
php artisan tinker --execute="
try {
    \$admin = App\Models\User::where('email', 'admin@example.com')->first();
    if (!\$admin) {
        \$admin = App\Models\User::create([
            'name' => 'Administrador',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'role' => 'admin'
        ]);
        echo 'Admin creado: ' . \$admin->email . PHP_EOL;
    } else {
        echo 'Admin ya existe: ' . \$admin->email . PHP_EOL;
    }
    
    \$user = App\Models\User::where('email', 'user@example.com')->first();
    if (!\$user) {
        \$user = App\Models\User::create([
            'name' => 'Revisor',
            'email' => 'user@example.com',
            'password' => bcrypt('password'),
            'role' => 'revisor'
        ]);
        echo 'Revisor creado: ' . \$user->email . PHP_EOL;
    } else {
        echo 'Revisor ya existe: ' . \$user->email . PHP_EOL;
    }
} catch (Exception \$e) {
    echo 'Error: ' . \$e->getMessage() . PHP_EOL;
}
"

echo "🌐 Iniciando servidor en puerto 8000..."
php artisan serve --host=0.0.0.0 --port=8000
