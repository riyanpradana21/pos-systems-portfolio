<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\PurchaseOrder;
use Inertia\Inertia;
use App\Http\Requests\PurchaseOrderRequest;
use Illuminate\Support\Facades\DB;
use App\Models\Gudang;
use App\Models\Product;

class PurchaseOrderController extends Controller
{
    public function index()
{
    $pos = PurchaseOrder::latest()->with([
        'fromWarehouse',
        'toWarehouse'
    ])->get();

    return Inertia::render(
        'Admin/PurchaseOrders/Index',
        compact('pos')
    );
}
public function create()
{
    $user = auth()->user();

    $allowedWarehouses = $user->warehouses()
        ->where('type', 'main')
        ->pluck('id');

    $products = Product::whereHas(
        'stocks',
        fn($q) =>
        $q->whereIn(
            'warehouse_id',
            $allowedWarehouses
        )
    )->get();


    return Inertia::render(
        'Admin/PurchaseOrders/Create',
        compact('products')
    );
}
public function store(PurchaseOrderRequest $request)
{
    DB::transaction(function () use ($request) {

        $po = PurchaseOrder::create([

            'po_number' => 'PO-' . now()->timestamp,

            'company_id' => auth()->user()->company_id,

            'from_warehouse_id' => $request->from_warehouse_id,

            'to_warehouse_id' => auth()->user()->warehouse_id,

            'created_by' => auth()->id(),

            'notes' => $request->notes

        ]);


        foreach ($request->items as $item) {

            $po->items()->create($item);

        }

    });

    return redirect()->route(
        'admin.purchase-orders.index'
    );
}
public function warehouses()
{
    return $this->belongsToMany(
        Gudang::class,
        'user_warehouse_access'
    );
}
}
