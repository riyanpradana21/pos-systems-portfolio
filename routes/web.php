<?php

use App\Http\Controllers\Admin\StockOpnameController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\StockCardController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\ProductStockController;
use App\Http\Controllers\Admin\BarcodeController;
use App\Http\Controllers\PwaController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Auth\LoginController;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\Admin\SystemLogController;
use App\Http\Controllers\Admin\CashierController;
use App\Http\Controllers\Admin\CompanyController;
use App\Http\Controllers\Admin\BrandController;
use App\Http\Controllers\Admin\PurchaseOrderController;
/*
|--------------------------------------------------------------------------
| Root Route
|--------------------------------------------------------------------------
*/

Route::get('/', function () {

    if (Auth::check()) {
        return redirect()->route('admin.dashboard');
    }

    return redirect()->route('login');

});

/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

Route::middleware('guest')->group(function () {

    Route::get('/login', [LoginController::class, 'index'])->name('login');
    Route::post('/login', [LoginController::class, 'store'])->name('login.store');

});

/*
|--------------------------------------------------------------------------
| Admin
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:web'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'index'])
            ->name('dashboard');

});

Route::post('/logout', [\App\Http\Controllers\Auth\LogoutController::class, '__invoke'])->name('logout')->middleware('auth');

Route::prefix('admin')
    ->middleware(['auth'])
    ->name('admin.')
    ->group(function () {

        /*
        |--------------------------------------------------------------------------
        | CASHIER ROUTES (BOLEH DIAKSES SEBELUM KASIR DIBUKA)
        |--------------------------------------------------------------------------
        */

        Route::resource('cashiers', CashierController::class)->only([
            'index',
            'create',
            'store',
            'edit',
            'update',
            'destroy'
        ]);

        Route::get('/admin/cashiers/create', [CashierController::class, 'create'])
    ->middleware('permission:buka-kasir.create');

        Route::resource('locations',
            \App\Http\Controllers\Admin\LocationController::class
        );

        Route::resource('gudangs', \App\Http\Controllers\Admin\GudangController::class);
        Route::resource('companies', CompanyController::class);
        Route::resource('brands', BrandController::class);
        Route::resource(
            'purchase-orders',
            PurchaseOrderController::class
        );

        Route::get(
    '/categories/{category}/subcategory',
    [CategoryController::class, 'subCategory']
)->name('categories.subcategory');

Route::post(
    'categories/sub',
    [\App\Http\Controllers\Admin\SubCategoryController::class, 'store']
)->name('categories.sub.store');

        /*
        |--------------------------------------------------------------------------
        | ROUTES YANG WAJIB KASIR SUDAH DIBUKA
        |--------------------------------------------------------------------------
        */

        Route::middleware(['cashier.opened'])->group(function () {

            /*
            |--------------------------------------------------------------------------
            | Dashboard
            |--------------------------------------------------------------------------
            */

            Route::get('/dashboard', DashboardController::class)
                ->name('dashboard')
                ->middleware('permission:dashboard.index');

            /*
            |--------------------------------------------------------------------------
            | System Logs
            |--------------------------------------------------------------------------
            */

            Route::get('/system-logs', [SystemLogController::class, 'index'])
                ->name('system.logs.index');

            /*
            |--------------------------------------------------------------------------
            | Resources
            |--------------------------------------------------------------------------
            */

            $resources = [
                'users' => [
                    'controller' => \App\Http\Controllers\Admin\UserController::class,
                    'permissions' => 'users.index|users.create|users.edit|users.delete'
                ],

                'roles' => [
                    'controller' => \App\Http\Controllers\Admin\RoleController::class,
                    'permissions' => 'roles.index|roles.create|roles.edit|roles.delete'
                ],

                'suppliers' => [
                    'controller' => \App\Http\Controllers\Admin\SupplierController::class,
                    'permissions' => 'suppliers.index|suppliers.create|suppliers.edit|suppliers.delete'
                ],

                'customers' => [
                    'controller' => \App\Http\Controllers\Admin\CustomerController::class,
                    'permissions' => 'customers.index|customers.create|customers.edit|customers.delete'
                ],

                'categories' => [
                    'controller' => CategoryController::class,
                    'permissions' => 'categories.index|categories.create|categories.edit|categories.delete'
                ],

                'units' => [
                    'controller' => \App\Http\Controllers\Admin\UnitController::class,
                    'permissions' => 'units.index|units.create|units.edit|units.delete'
                ],

                'products' => [
                    'controller' => ProductController::class,
                    'permissions' => 'products.index|products.create|products.edit|products.delete'
                ],

                'stocks' => [
                    'controller' => ProductStockController::class,
                    'permissions' => 'stocks.index|stocks.create|stocks.edit|stocks.destroy'
                ],

                'stock-opnames' => [
                    'controller' => StockOpnameController::class,
                    'permissions' => 'stock-opnames.index|stock-opnames.create|stock-opnames.edit|stock-opnames.show'
                ],

                'stock-cards' => [
                    'controller' => StockCardController::class,
                    'permissions' => 'stock-cards.index'
                ],
            ];

            foreach ($resources as $name => $resource) {

                Route::resource($name, $resource['controller'])
                    ->middleware("permission:{$resource['permissions']}");
            }

            /*
            |--------------------------------------------------------------------------
            | SALES
            |--------------------------------------------------------------------------
            */

            Route::prefix('sales')
                ->name('sales.')
                ->middleware('permission:transactions.index')
                ->group(function () {

                    Route::get('/', [\App\Http\Controllers\Admin\TransactionController::class, 'index'])->name('index');

                    Route::post('/add-product', [\App\Http\Controllers\Admin\TransactionController::class, 'addProductToCart']);

                    Route::delete('/delete-from-cart/{id}', [\App\Http\Controllers\Admin\TransactionController::class, 'deleteFromCart']);

                    Route::post('/process-payment', [\App\Http\Controllers\Admin\TransactionController::class, 'processPayment']);

                    Route::post('/get-snap-token', [\App\Http\Controllers\Admin\TransactionController::class, 'getSnapToken']);

                    Route::put('/update-qty/{id}', [\App\Http\Controllers\Admin\TransactionController::class, 'updateQty']);

                    Route::post('/cart/increase/{id}', [\App\Http\Controllers\Admin\CartController::class, 'increase']);

                    Route::post('/cart/decrease/{id}', [\App\Http\Controllers\Admin\CartController::class, 'decrease']);
                });

            /*
            |--------------------------------------------------------------------------
            | REPORT
            |--------------------------------------------------------------------------
            */

            Route::prefix('report')
                ->name('report.')
                ->middleware('permission:reports.index')
                ->group(function () {

                    Route::get('/', [\App\Http\Controllers\Admin\ReportController::class, 'index'])
                        ->name('index');

                    Route::get('/generate', [\App\Http\Controllers\Admin\ReportController::class, 'generate'])
                        ->name('generate');
                });

        });

    });
