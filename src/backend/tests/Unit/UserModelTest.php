<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserModelTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test user full name attribute
     */
    public function test_user_full_name_attribute(): void
    {
        $user = User::factory()->make([
            'first_name' => 'John',
            'last_name' => 'Doe',
        ]);

        $this->assertEquals('John Doe', $user->full_name);
    }

    /**
     * Test user is admin method
     */
    public function test_user_is_admin_method(): void
    {
        $admin = User::factory()->admin()->make();
        $reviewer = User::factory()->reviewer()->make();

        $this->assertTrue($admin->isAdmin());
        $this->assertFalse($reviewer->isAdmin());
    }

    /**
     * Test user is reviewer method
     */
    public function test_user_is_reviewer_method(): void
    {
        $admin = User::factory()->admin()->make();
        $reviewer = User::factory()->reviewer()->make();

        $this->assertFalse($admin->isReviewer());
        $this->assertTrue($reviewer->isReviewer());
    }

    /**
     * Test user roles constant
     */
    public function test_user_roles_constant(): void
    {
        $expectedRoles = ['Administrador', 'Revisor'];
        
        $this->assertEquals($expectedRoles, User::ROLES);
        $this->assertEquals('Administrador', User::ROLE_ADMIN);
        $this->assertEquals('Revisor', User::ROLE_REVIEWER);
    }

    /**
     * Test user by role scope
     */
    public function test_user_by_role_scope(): void
    {
        User::factory()->admin()->create();
        User::factory()->reviewer()->count(2)->create();

        $admins = User::byRole(User::ROLE_ADMIN)->get();
        $reviewers = User::byRole(User::ROLE_REVIEWER)->get();

        $this->assertCount(1, $admins);
        $this->assertCount(2, $reviewers);
    }
}
