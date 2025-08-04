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

# Crear tablas directamente con SQL
echo "🗄️ Configurando base de datos..."
php artisan tinker --execute="
\DB::statement('
CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(191) NOT NULL,
    email VARCHAR(191) NOT NULL UNIQUE,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(191) NOT NULL,
    role ENUM(\"admin\", \"revisor\") NOT NULL DEFAULT \"revisor\",
    remember_token VARCHAR(100) NULL,
    deleted_at TIMESTAMP NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
');

\DB::statement('
CREATE TABLE IF NOT EXISTS personal_access_tokens (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tokenable_type VARCHAR(191) NOT NULL,
    tokenable_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(191) NOT NULL,
    token VARCHAR(64) NOT NULL UNIQUE,
    abilities TEXT NULL,
    last_used_at TIMESTAMP NULL,
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    INDEX personal_access_tokens_tokenable_type_tokenable_id_index (tokenable_type, tokenable_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
');
"

# Crear usuarios
echo "👤 Creando usuarios..."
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
