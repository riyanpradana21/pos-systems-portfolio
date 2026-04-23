<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SystemLog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Jenssegers\Agent\Agent;

class SystemLogController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:web');
    }

    public function index(Request $request)
{
    $logs = SystemLog::with('user')

        ->when($request->search, function ($query, $search) {

            $query->where(function ($q) use ($search) {

                $q->where('action', 'like', "%{$search}%")
                  ->orWhere('module', 'like', "%{$search}%")
                  ->orWhere('ip_address', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($uq) use ($search) {
                      $uq->where('name', 'like', "%{$search}%");
                  });

            });

        })

        ->when($request->start_date, function ($query, $startDate) {
            $query->whereDate('created_at', '>=', $startDate);
        })

        ->when($request->end_date, function ($query, $endDate) {
            $query->whereDate('created_at', '<=', $endDate);
        })

        ->latest()
        ->paginate(10)
        ->through(function ($log) {

            $agent = new Agent();

            if ($log->user_agent) {
                $agent->setUserAgent($log->user_agent);

                $os = $agent->platform() ?? 'Unknown OS';
                $browser = $agent->browser() ?? 'Unknown Browser';
                $version = $agent->version($browser) ?? '';

                $deviceInfo = "{$os} - {$browser} {$version}";
            } else {
                $deviceInfo = 'Unknown Device';
            }

            $log->device_trace = "{$log->ip_address} | {$deviceInfo}";

            return $log;
        })
        ->withQueryString();

    return Inertia::render('Admin/SystemLogs/Index', [
        'logs' => $logs,
        'filters' => [
            'search' => $request->search,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
        ],
    ]);
}
}