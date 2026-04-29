<?php

namespace Codersandip\RolePermissionVisualizer\Tests\Feature;

use Codersandip\RolePermissionVisualizer\Tests\TestCase;

class VisualizerTest extends TestCase
{
    /** @test */
    public function it_can_access_the_visualizer_index_in_local_environment()
    {
        // Default env in test is 'testing'. Middleware allows 'local' or via Gate.
        // We will simulate local env
        app()->detectEnvironment(function () { return 'local'; });

        $response = $this->get('/test-visualizer');
        
        $response->assertStatus(200);
        $response->assertViewIs('visualizer::index');
    }
    
    /** @test */
    public function it_can_fetch_graph_data()
    {
        app()->detectEnvironment(function () { return 'local'; });

        $response = $this->get('/test-visualizer/api/graph-data');
        
        $response->assertStatus(200);
        $response->assertJsonStructure([
            'nodes',
            'edges'
        ]);
    }
    
    /** @test */
    public function it_can_fetch_conflicts_data()
    {
        app()->detectEnvironment(function () { return 'local'; });

        $response = $this->get('/test-visualizer/api/conflicts');
        
        $response->assertStatus(200);
        $response->assertJsonStructure([
            'redundant_permissions',
            'direct_and_role_permissions'
        ]);
    }
}
