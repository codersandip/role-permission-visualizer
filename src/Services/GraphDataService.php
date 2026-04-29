<?php

namespace Codersandip\RolePermissionVisualizer\Services;

use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Support\Facades\Schema;

class GraphDataService
{
    public function getGraphData(): array
    {
        $nodes = [];
        $edges = [];

        // 1. Fetch Roles
        $roles = config('permission.models.role', Role::class)::with('permissions')->get();
        // 2. Fetch Permissions
        $permissions = config('permission.models.permission', Permission::class)::all();
        // 3. Fetch Users (if applicable and schema has users table)
        $userModelClass = config('permission-visualizer.user_model') ?? config('auth.providers.users.model');
        
        $users = [];
        if ($userModelClass && class_exists($userModelClass)) {
            // Let's only fetch active/first 100 users to avoid massive graphs, or just users with roles
            try {
                $users = $userModelClass::has('roles')->with('roles')->limit(100)->get();
            } catch (\Exception $e) {
                // Ignore if relation doesn't exist
            }
        }

        // Layouting positioning will be handled by React Flow / Dagre on the frontend,
        // so we don't need to specify exact x/y positions here.

        // Generate Nodes for Permissions
        foreach ($permissions as $permission) {
            $nodes[] = [
                'id' => 'perm_' . $permission->id,
                'type' => 'customNode',
                'data' => [
                    'label' => $permission->name,
                    'type' => 'permission',
                    'guard' => $permission->guard_name,
                    'details' => $permission->toArray(),
                ],
                'position' => ['x' => 0, 'y' => 0], // Placeholder
            ];
        }

        // Generate Nodes for Roles & Edges to Permissions
        foreach ($roles as $role) {
            $roleNodeId = 'role_' . $role->id;
            $nodes[] = [
                'id' => $roleNodeId,
                'type' => 'customNode',
                'data' => [
                    'label' => $role->name,
                    'type' => 'role',
                    'guard' => $role->guard_name,
                    'details' => $role->toArray(),
                ],
                'position' => ['x' => 0, 'y' => 0], // Placeholder
            ];

            foreach ($role->permissions as $permission) {
                $edges[] = [
                    'id' => 'edge_role_' . $role->id . '_perm_' . $permission->id,
                    'source' => $roleNodeId,
                    'target' => 'perm_' . $permission->id,
                    'type' => 'smoothstep',
                    'animated' => false,
                ];
            }
        }

        // Generate Nodes for Users & Edges to Roles
        foreach ($users as $user) {
            $userNodeId = 'user_' . $user->id;
            $nodes[] = [
                'id' => $userNodeId,
                'type' => 'customNode',
                'data' => [
                    'label' => $user->name ?? $user->email ?? 'User #' . $user->id,
                    'type' => 'user',
                    'details' => $user->toArray(),
                ],
                'position' => ['x' => 0, 'y' => 0], // Placeholder
            ];

            foreach ($user->roles as $role) {
                $edges[] = [
                    'id' => 'edge_user_' . $user->id . '_role_' . $role->id,
                    'source' => $userNodeId,
                    'target' => 'role_' . $role->id,
                    'type' => 'smoothstep',
                    'animated' => true,
                ];
            }
        }

        return [
            'nodes' => $nodes,
            'edges' => $edges,
        ];
    }
}
