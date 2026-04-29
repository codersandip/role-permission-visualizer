<?php

use Codersandip\RolePermissionVisualizer\Http\Controllers\VisualizerController;
use Illuminate\Support\Facades\Route;

Route::get('/', [VisualizerController::class, 'index'])->name('visualizer.index');
Route::get('/api/graph-data', [VisualizerController::class, 'graphData'])->name('visualizer.graphData');
Route::get('/api/conflicts', [VisualizerController::class, 'conflicts'])->name('visualizer.conflicts');
