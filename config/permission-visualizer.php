<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Route Configuration
    |--------------------------------------------------------------------------
    |
    | These configuration options determine the route prefix and middleware
    | for the visualizer dashboard. By default, the visualizer is accessible
    | at /role-permission-visualizer and uses the web middleware group.
    |
    */

    'route' => [
        'prefix' => 'role-permission-visualizer',
        'middleware' => ['web', 'visualizer.access'],
    ],

    /*
    |--------------------------------------------------------------------------
    | User Model
    |--------------------------------------------------------------------------
    |
    | Define the User model used in your application to map users in the graph.
    | If null, it will fallback to the auth.providers.users.model configuration.
    |
    */

    'user_model' => null,

    /*
    |--------------------------------------------------------------------------
    | Cache Settings
    |--------------------------------------------------------------------------
    |
    | For large datasets, fetching the graph can be slow. You can enable caching
    | to improve performance. The cache duration is set in seconds.
    |
    */

    'cache' => [
        'enabled' => false,
        'ttl' => 3600, // 1 hour
    ],
];
