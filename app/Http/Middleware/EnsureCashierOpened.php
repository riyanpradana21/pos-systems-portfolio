<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\CashierSession;

class EnsureCashierOpened
{
    public function handle(Request $request, Closure $next)
    {
        if (!$request->user()) {
            return $next($request);
        }

        $isOpen = CashierSession::where('user_id', $request->user()->id)
            ->where('is_open', true)
            ->exists();

        if (!$isOpen && !$request->is('admin/cashiers*')) {
            return redirect('/admin/cashiers/create')
                ->with('warning', 'Silakan buka kasir terlebih dahulu.');
        }

        return $next($request);
    }
}