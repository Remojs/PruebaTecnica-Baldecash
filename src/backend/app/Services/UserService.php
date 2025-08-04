<?php

declare(strict_types=1);

namespace App\Services;

use App\Mail\SendCredentialsMail;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

/**
 * User Service
 * 
 * Business logic layer for User operations
 */
class UserService
{
    public function __construct(
        private UserRepository $userRepository
    ) {}

    /**
     * Get paginated users
     */
    public function getPaginatedUsers(int $perPage = 15): LengthAwarePaginator
    {
        return $this->userRepository->getPaginated($perPage);
    }

    /**
     * Get all users
     */
    public function getAllUsers(): Collection
    {
        return $this->userRepository->getAll();
    }

    /**
     * Find user by ID
     */
    public function findUser(int $id): ?User
    {
        return $this->userRepository->findById($id);
    }

    /**
     * Create a new user with automatic password generation and email sending
     */
    public function createUser(array $data): User
    {
        // Generate temporary password
        $temporaryPassword = $this->generateTemporaryPassword();
        
        // Add hashed password to data
        $data['password'] = Hash::make($temporaryPassword);
        
        // Create user
        $user = $this->userRepository->create($data);
        
        // Send credentials email
        $this->sendCredentialsEmail($user, $temporaryPassword);
        
        return $user;
    }

    /**
     * Update user
     */
    public function updateUser(User $user, array $data): bool
    {
        return $this->userRepository->update($user, $data);
    }

    /**
     * Delete user (soft delete)
     */
    public function deleteUser(User $user): bool
    {
        return $this->userRepository->delete($user);
    }

    /**
     * Authenticate user
     */
    public function authenticate(string $email, string $password): ?User
    {
        $user = $this->userRepository->findByEmail($email);
        
        if ($user && Hash::check($password, $user->password)) {
            return $user;
        }
        
        return null;
    }

    /**
     * Generate temporary password
     */
    private function generateTemporaryPassword(): string
    {
        return Str::random(12);
    }

    /**
     * Send credentials email
     */
    private function sendCredentialsEmail(User $user, string $temporaryPassword): void
    {
        try {
            Mail::to($user->email)->send(new SendCredentialsMail($user, $temporaryPassword));
        } catch (\Exception $e) {
            // Log error but don't fail user creation
            \Illuminate\Support\Facades\Log::error('Failed to send credentials email', [
                'user_id' => $user->id,
                'email' => $user->email,
                'error' => $e->getMessage()
            ]);
        }
    }

    /**
     * Get users by role
     */
    public function getUsersByRole(string $role): Collection
    {
        return $this->userRepository->getByRole($role);
    }

    /**
     * Check if email is available
     */
    public function isEmailAvailable(string $email, ?int $excludeUserId = null): bool
    {
        return !$this->userRepository->emailExists($email, $excludeUserId);
    }
}
