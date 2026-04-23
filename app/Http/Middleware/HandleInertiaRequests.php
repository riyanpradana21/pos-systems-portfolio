<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\CashierSession;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth'=>[
                'user' => fn () => $request->user(),
    'permissions' => fn () => $request->user()
        ? $request->user()->getAllPermissions()->pluck('name')
        : [],

            ],

            'is_cashier_open' => function () use ($request) {

            if (!$request->user()) {
                return false;
            }

            return CashierSession::where(
                'user_id',
                $request->user()->id
            )
            ->where('is_open', true)
            ->exists();
        },

            'flash' => [
            'success' => session('success'),
            'error' => session('error'),
            'user_name' => session('user_name'),
        ],

        ]);
    }
}
