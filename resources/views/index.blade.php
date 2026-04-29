<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Role Permission Visualizer</title>
    <!-- Use Tailwind CSS or any base reset since we are loading MUI -->
    <style>
        body, html {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            background-color: #f3f4f6;
        }
        #visualizer-app {
            width: 100%;
            height: 100vh;
        }
    </style>
    <!-- Load Vite assets if published/available -->
    @if(file_exists(public_path('vendor/role-permission-visualizer/manifest.json')))
        @php
            $manifest = json_decode(file_get_contents(public_path('vendor/role-permission-visualizer/manifest.json')), true);
            $jsFile = $manifest['resources/js/main.jsx']['file'];
            $cssFiles = array_key_exists('css', $manifest['resources/js/main.jsx']) ? $manifest['resources/js/main.jsx']['css'] : [];
        @endphp
        <script type="module" src="{{ asset('vendor/role-permission-visualizer/' . $jsFile) }}"></script>
        @foreach($cssFiles as $cssFile)
            <link rel="stylesheet" href="{{ asset('vendor/role-permission-visualizer/' . $cssFile) }}">
        @endforeach
    @else
        <!-- Development fallback using Vite server (only works locally when package is developed) -->
        <script type="module">
            import RefreshRuntime from 'http://localhost:5173/@react-refresh'
            RefreshRuntime.injectIntoGlobalHook(window)
            window.$RefreshReg$ = () => {}
            window.$RefreshSig$ = () => (type) => type
            window.__vite_plugin_react_preamble_installed__ = true
        </script>
        <script type="module" src="http://localhost:5173/@vite/client"></script>
        <script type="module" src="http://localhost:5173/resources/js/main.jsx"></script>
    @endif
    <!-- Configure API Base route -->
    <script>
        window.VisualizerConfig = {
            apiPrefix: "{{ url(config('permission-visualizer.route.prefix', 'role-permission-visualizer')) }}"
        };
    </script>
</head>
<body>
    <div id="visualizer-app"></div>
</body>
</html>
