<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Requests\StoreSubCategoryRequest;
use App\Models\Category;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class SubCategoryController extends Controller
{
   public function store(StoreSubCategoryRequest $request)
{
    DB::transaction(function () use ($request) {

        foreach ($request->level_2 ?? [] as $item) {

            if (!empty($item['id'])) {

                Category::where('id', $item['id'])
                    ->update([
                        'name' => $item['name'],
                        'description' => $item['description']
                    ]);

            } else {

                Category::create([
                    'name' => $item['name'],
                    'description' => $item['description'],
                    'parent_id' => $request->parent_id
                ]);

            }

        }

    });

    return redirect()
        ->route('admin.categories.index')
        ->with('success', 'Sub kategori berhasil disimpan');
}
}
