<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsersTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'first_name' => 'Admin',
            'last_name' => 'BaldeCash',
            'email' => 'admin@baldecash.com',
            'password' => Hash::make('admin123'),
            'role' => User::ROLE_ADMIN,
            'email_verified_at' => now(),
        ]);

        // Create reviewer user
        User::create([
            'first_name' => 'Revisor',
            'last_name' => 'BaldeCash',
            'email' => 'revisor@baldecash.com',
            'password' => Hash::make('revisor123'),
            'role' => User::ROLE_REVIEWER,
            'email_verified_at' => now(),
        ]);

        // Create 100 random users as specified in context
        User::factory(100)->create();
    }
}
