<?php

namespace Codersandip\RolePermissionVisualizer\Http\Controllers;

use Illuminate\Routing\Controller;
use Codersandip\RolePermissionVisualizer\Services\GraphDataService;
use Codersandip\RolePermissionVisualizer\Services\ConflictDetectionService;
use Illuminate\Http\JsonResponse;

class VisualizerController extends Controller
{
    public function index()
    {
        return view('visualizer::index');
    }

    public function graphData(GraphDataService $graphDataService): JsonResponse
    {
        $data = config('permission-visualizer.cache.enabled')
            ? cache()->remember('visualizer_graph_data', config('permission-visualizer.cache.ttl'), function () use ($graphDataService) {
                return $graphDataService->getGraphData();
            })
            : $graphDataService->getGraphData();

        return response()->json($data);
    }

    public function conflicts(ConflictDetectionService $conflictDetectionService): JsonResponse
    {
        $data = config('permission-visualizer.cache.enabled')
            ? cache()->remember('visualizer_conflicts_data', config('permission-visualizer.cache.ttl'), function () use ($conflictDetectionService) {
                return $conflictDetectionService->detectConflicts();
            })
            : $conflictDetectionService->detectConflicts();

        return response()->json($data);
    }
}
