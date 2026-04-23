<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryRequest;
use App\Models\Category;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:web');
    }


    /*
    =========================
    INDEX
    =========================
    */

    public function index(Request $request)
{
    $categories = Category::query()
        ->whereNull('parent_id') // 🔥 hanya parent category
        ->when($request->q, function ($query) use ($request) {
            $query->where('name', 'like', "%{$request->q}%");
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return inertia('Admin/Categories/Index', [
        'categories' => $categories,
        'filters' => [
            'q' => $request->q
        ]
    ]);
}


    /*
    =========================
    CREATE PAGE
    =========================
    */

    public function create()
    {
        return Inertia::render('Admin/Categories/Create');
    }


    /*
    =========================
    STORE
    =========================
    */

    public function store(CategoryRequest $request)
{
    Category::create($request->validated());

    return redirect()
        ->route('admin.categories.index')
        ->with('success', 'Kategori berhasil ditambahkan');
}


    /*
    =========================
    EDIT PAGE
    =========================
    */

    public function edit(Category $category)
    {
        return Inertia::render('Admin/Categories/Edit', [

            'category' => $category

        ]);
    }


    /*
    =========================
    UPDATE
    =========================
    */

    public function update(CategoryRequest $request, Category $category)
    {
        $category->update($request->validated());

        logActivity(
            'UPDATE',
            'CATEGORY',
            'Mengubah Category: ' . $category->name
        );

        return redirect()
            ->route('admin.categories.index')
            ->with('message', 'Category updated successfully.');
    }


    /*
    =========================
    DELETE
    =========================
    */

    public function destroy(Category $category)
    {
        if ($category->products()->exists()) {

            return redirect()
                ->route('admin.categories.index')
                ->with('error', 'Category masih digunakan oleh produk.');

        }

        try {

            DB::transaction(function () use ($category) {

                logActivity(
                    'DELETE',
                    'CATEGORY',
                    'Menghapus Category: ' . $category->name
                );

                $category->delete();

            });

            return redirect()
                ->route('admin.categories.index')
                ->with('message', 'Category deleted successfully.');

        } catch (\Throwable $e) {

            Log::error('Failed delete category', [

                'category_id' => $category->id,
                'error' => $e->getMessage()

            ]);

            return redirect()
                ->route('admin.categories.index')
                ->with('error', 'Terjadi kesalahan saat menghapus category.');

        }
    }

public function subCategory(Category $category)
{
    $category->load('children');

    return Inertia::render('Admin/Categories/SubCategory', [

        'category' => $category,

        'subcategories' => $category->children

    ]);
}

}