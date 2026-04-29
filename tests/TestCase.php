<?php

namespace Codersandip\RolePermissionVisualizer\Tests;

use Orchestra\Testbench\TestCase as Orchestra;
use Codersandip\RolePermissionVisualizer\RolePermissionVisualizerServiceProvider;
use Spatie\Permission\PermissionServiceProvider;

class TestCase extends Orchestra
{
    protected function setUp(): void
    {
        parent::setUp();
    }

    protected function getPackageProviders($app)
    {
        return [
            RolePermissionVisualizerServiceProvider::class,
            PermissionServiceProvider::class,
        ];
    }

    public function getEnvironmentSetUp($app)
    {
        config()->set('database.default', 'testing');
        config()->set('permission-visualizer.route.prefix', 'test-visualizer');
    }
}
