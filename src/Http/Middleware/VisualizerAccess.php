<?php

namespace Codersandip\RolePermissionVisualizer\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class VisualizerAccess
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // By default, allow access only in local environment
        // To customize, developers should define a gate in their AuthServiceProvider:
        // Gate::define('viewRolePermissionVisualizer', function ($user) { return true; });

        if (Gate::has('viewRolePermissionVisualizer')) {
            if (!Gate::check('viewRolePermissionVisualizer')) {
                abort(403, 'Unauthorized access to Role Permission Visualizer.');
            }
        } elseif (!app()->environment('local')) {
            abort(403, 'Role Permission Visualizer is only available in local environment by default. Please define a gate "viewRolePermissionVisualizer" to allow access.');
        }

        return $next($request);
    }
}
