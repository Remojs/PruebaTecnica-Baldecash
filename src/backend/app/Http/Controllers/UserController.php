<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * User Controller
 * 
 * Handles CRUD operations for users
 */
class UserController extends Controller
{
    public function __construct(
        private UserService $userService
    ) {}

    /**
     * Display a listing of users
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = $request->get('per_page', 15);
        $users = $this->userService->getPaginatedUsers((int) $perPage);

        return response()->json([
            'message' => 'Usuarios obtenidos exitosamente.',
            'data' => UserResource::collection($users->items()),
            'meta' => [
                'current_page' => $users->currentPage(),
                'last_page' => $users->lastPage(),
                'per_page' => $users->perPage(),
                'total' => $users->total(),
            ]
        ], 200);
    }

    /**
     * Store a newly created user
     */
    public function store(StoreUserRequest $request): JsonResponse
    {
        $data = $request->validated();
        
        $user = $this->userService->createUser($data);

        return response()->json([
            'message' => 'Usuario creado exitosamente. Se han enviado las credenciales por correo electrónico.',
            'data' => new UserResource($user)
        ], 201);
    }

    /**
     * Display the specified user
     */
    public function show(int $id): JsonResponse
    {
        $user = $this->userService->findUser($id);

        if (!$user) {
            return response()->json([
                'message' => 'Usuario no encontrado.'
            ], 404);
        }

        return response()->json([
            'message' => 'Usuario obtenido exitosamente.',
            'data' => new UserResource($user)
        ], 200);
    }

    /**
     * Update the specified user
     */
    public function update(UpdateUserRequest $request, int $id): JsonResponse
    {
        $user = $this->userService->findUser($id);

        if (!$user) {
            return response()->json([
                'message' => 'Usuario no encontrado.'
            ], 404);
        }

        $data = $request->validated();
        $updated = $this->userService->updateUser($user, $data);

        if (!$updated) {
            return response()->json([
                'message' => 'Error al actualizar el usuario.'
            ], 500);
        }

        // Refresh user data
        $user->refresh();

        return response()->json([
            'message' => 'Usuario actualizado exitosamente.',
            'data' => new UserResource($user)
        ], 200);
    }

    /**
     * Remove the specified user (soft delete)
     */
    public function destroy(int $id): JsonResponse
    {
        $user = $this->userService->findUser($id);

        if (!$user) {
            return response()->json([
                'message' => 'Usuario no encontrado.'
            ], 404);
        }

        $deleted = $this->userService->deleteUser($user);

        if (!$deleted) {
            return response()->json([
                'message' => 'Error al eliminar el usuario.'
            ], 500);
        }

        return response()->json([
            'message' => 'Usuario eliminado exitosamente.'
        ], 200);
    }
}
