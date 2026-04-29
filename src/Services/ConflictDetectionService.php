<?php

namespace Codersandip\RolePermissionVisualizer\Services;

use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class ConflictDetectionService
{
    public function detectConflicts(): array
    {
        $conflicts = [
            'redundant_permissions' => [],
            'direct_and_role_permissions' => [],
        ];

        /*
         * Detect duplicate direct permissions vs role permissions for users.
         * For users that have a role containing a permission, AND have that permission assigned directly.
         */
        $userModelClass = config('permission-visualizer.user_model') ?? config('auth.providers.users.model');

        if ($userModelClass && class_exists($userModelClass)) {
            try {
                $users = $userModelClass::with(['roles.permissions', 'permissions'])->get();

                foreach ($users as $user) {
                    $rolePermissions = [];

                    // Collect all permissions granted via roles
                    foreach ($user->roles as $role) {
                        foreach ($role->permissions as $rolePerm) {
                            $rolePermissions[$rolePerm->id] = $role->name;
                        }
                    }

                    // Check direct permissions
                    foreach ($user->permissions as $directPerm) {
                        if (isset($rolePermissions[$directPerm->id])) {
                            $conflicts['direct_and_role_permissions'][] = [
                                'user_id' => $user->id,
                                'user_label' => $user->name ?? $user->email ?? 'User #' . $user->id,
                                'permission' => $directPerm->name,
                                'role_name' => $rolePermissions[$directPerm->id],
                                'message' => "User has permission '{$directPerm->name}' assigned directly AND via role '{$rolePermissions[$directPerm->id]}'."
                            ];
                        }
                    }
                }
            } catch (\Exception $e) {
                // Ignore if relations or table doesn't exist
            }
        }

        /*
         * Detect overlapping permissions across assigned roles.
         * E.g., User has Role A and Role B, and both roles grant the exact same permission.
         */
        if (isset($users)) {
            foreach ($users as $user) {
                $permissionSourceRoles = []; // perm_id => [role_name1, role_name2]
                foreach ($user->roles as $role) {
                    foreach ($role->permissions as $perm) {
                        $permissionSourceRoles[$perm->id][] = $role->name;
                    }
                }

                foreach ($permissionSourceRoles as $permId => $rolesForPerm) {
                    if (count($rolesForPerm) > 1) {
                        try {
                            $permName = config('permission.models.permission', Permission::class)::find($permId)->name;
                            $conflicts['redundant_permissions'][] = [
                                'user_id' => $user->id,
                                'user_label' => $user->name ?? $user->email ?? 'User #' . $user->id,
                                'permission' => $permName,
                                'roles' => $rolesForPerm,
                                'message' => "User inherits permission '{$permName}' redundantly via multiple roles: " . implode(', ', $rolesForPerm) . "."
                            ];
                        } catch (\Exception $e) {
                            continue;
                        }
                    }
                }
            }
        }

        return $conflicts;
    }
}
