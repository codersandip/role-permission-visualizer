<?php

namespace Codersandip\RolePermissionVisualizer;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;

class RolePermissionVisualizerServiceProvider extends ServiceProvider
{
    public function boot()
    {
        if ($this->app->runningInConsole()) {
            $this->publishes([
                __DIR__.'/../config/permission-visualizer.php' => config_path('permission-visualizer.php'),
            ], 'visualizer-config');

            $this->publishes([
                __DIR__.'/../resources/dist' => public_path('vendor/role-permission-visualizer'),
            ], 'visualizer-assets');
            
            $this->publishes([
                __DIR__.'/../resources/views' => resource_path('views/vendor/role-permission-visualizer'),
            ], 'visualizer-views');
        }

        $this->loadViewsFrom(__DIR__.'/../resources/views', 'visualizer');

        $this->registerRoutes();
    }

    public function register()
    {
        $this->mergeConfigFrom(
            __DIR__.'/../config/permission-visualizer.php', 'permission-visualizer'
        );

        $this->app->make('router')->aliasMiddleware('visualizer.access', Http\Middleware\VisualizerAccess::class);
    }

    protected function registerRoutes()
    {
        Route::group([
            'prefix' => config('permission-visualizer.route.prefix'),
            'middleware' => config('permission-visualizer.route.middleware'),
            'namespace' => 'Codersandip\RolePermissionVisualizer\Http\Controllers',
        ], function () {
            $this->loadRoutesFrom(__DIR__.'/../routes/web.php');
        });
    }
}
