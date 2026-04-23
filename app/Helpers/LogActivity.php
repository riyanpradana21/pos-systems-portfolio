<?php

use App\Models\SystemLog;
use Illuminate\Support\Facades\Auth;
use Jenssegers\Agent\Agent;

if (!function_exists('logActivity')) {
    function logActivity($action, $module, $description)
    {
        $user = Auth::user();

        $ip = request()->ip();
        $username = $user?->name ?? 'guest';
        $userAgent = request()->userAgent();

        $deviceTrace = "{$ip} | {$username} - {$userAgent}";

        SystemLog::create([
            'user_id' => $user?->id,
            'action' => $action,
            'module' => $module,
            'description' => $description,
            'ip_address' => $ip,
            'user_agent' => $userAgent,
            'device_trace' => $deviceTrace,
        ]);
    }
}