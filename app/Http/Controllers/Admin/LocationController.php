<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use App\Models\Location;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\LocationRequest;
use App\Models\Gudang;

class LocationController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Locations/Index', [
            'locations' => Location::with('category', 'gudang')
                ->latest()
                ->get()
        ]);
    }

    public function create()
{
    return Inertia::render('Admin/Locations/Create', [

        'categories' => Category::select('id','name')->get(),

        'gudangs' => Gudang::select('id','nama_gudang')->get()

    ]);
}

    public function store(LocationRequest $request)
    {
        Location::create([
            ...$request->validated(),

            'category_ids' => $request->category_ids ?? [],

            'is_production' => $request->boolean('is_production'),
            'is_transfer' => $request->boolean('is_transfer')
        ]);

        return redirect()
            ->route('admin.locations.index')
            ->with('success','Lokasi berhasil dibuat');
    }

    public function edit(Location $location)
{
    return Inertia::render('Admin/Locations/Edit', [

        'location' => $location,

        'categories' => Category::select('id','name')->get(),

        'gudangs' => Gudang::select('id','nama_gudang')->get()

    ]);
}

    public function update(LocationRequest $request, Location $location)
    {
        $location->update([
            ...$request->validated(),

            'category_ids' => $request->category_ids ?? [],

            'is_production' => $request->boolean('is_production'),
            'is_transfer' => $request->boolean('is_transfer')
        ]);

        return redirect()
            ->route('admin.locations.index')
            ->with('success','Lokasi berhasil diupdate');
    }

    public function destroy(Location $location)
    {
        $location->delete();

        return back()->with('success','Lokasi berhasil dihapus');
    }
}