<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Credenciales de acceso</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 5px;
            margin-bottom: 20px;
        }
        .credentials {
            background-color: #e9ecef;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #dee2e6;
            font-size: 0.9em;
            color: #6c757d;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>¡Bienvenido a BaldeCash!</h1>
    </div>

    <p>Hola <strong><?php echo e($user->full_name); ?></strong>,</p>

    <p>Se ha creado una cuenta para ti en la plataforma BaldeCash. A continuación encontrarás tus credenciales de acceso:</p>

    <div class="credentials">
        <h3>Credenciales de acceso:</h3>
        <p><strong>Email:</strong> <?php echo e($user->email); ?></p>
        <p><strong>Contraseña temporal:</strong> <?php echo e($temporaryPassword); ?></p>
        <p><strong>Rol asignado:</strong> <?php echo e($user->role); ?></p>
    </div>

    <p><strong>Importante:</strong> Por seguridad, te recomendamos cambiar tu contraseña temporal en tu primer inicio de sesión.</p>

    <p>Puedes acceder a la plataforma utilizando estas credenciales.</p>

    <p>¡Esperamos que tengas una excelente experiencia!</p>

    <div class="footer">
        <p>Saludos,<br>
        El equipo de BaldeCash</p>
        
        <p><em>Este es un correo automático, por favor no respondas a este mensaje.</em></p>
    </div>
</body>
</html>
<?php /**PATH /var/www/html/resources/views/emails/send-credentials.blade.php ENDPATH**/ ?>