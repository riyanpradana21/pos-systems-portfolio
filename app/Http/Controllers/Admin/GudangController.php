<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Gudang;
// use App\Models\Location;
use Inertia\Inertia;
use App\Http\Requests\GudangRequest;
use App\Models\Company;

class GudangController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Gudangs/Index', [

            'gudangs' => Gudang::with('company')->latest()->get()

        ]);
    }


    public function create()
{
    $companies = Company::all();

    return Inertia::render('Admin/Gudangs/Create', [

        'companies' => $companies

    ]);
}


    public function store(GudangRequest $request)
{
    Gudang::create($request->validated());

    return redirect()
        ->route('admin.gudangs.index')
        ->with('success', 'Gudang berhasil dibuat');
}


    public function edit(Gudang $gudang)
    {
        return Inertia::render('Admin/Gudangs/Edit', [

            'gudang' => $gudang,

            // 'locations' => Location::select('id','nama')->get(),
            'companies' => Company::select('id','name')->get()

        ]);
    }


    public function update(GudangRequest $request, Gudang $gudang)
    {
        $gudang->update([

            ...$request->validated(),

            'status' => $request->boolean('status'),

            'is_konsinyasi' => $request->boolean('is_konsinyasi'),

            'is_barang_rusak' => $request->boolean('is_barang_rusak'),

            'is_virtual' => $request->boolean('is_virtual'),

        ]);

        return redirect()->route('admin.gudangs.index');
    }


    public function destroy(Gudang $gudang)
    {
        $gudang->delete();

        return back();
    }
}
