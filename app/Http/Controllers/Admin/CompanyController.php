<?php

namespace App\Http\Controllers\Admin;

use App\Models\Company;
use Inertia\Inertia;
use App\Http\Controllers\Controller;
use App\Http\Requests\CompanyRequest;

class CompanyController extends Controller
{

    public function index()
    {
        return Inertia::render('Admin/Companies/Index', [

            'companies' => Company::latest()->get()

        ]);
    }


    public function create()
    {
        return Inertia::render('Admin/Companies/Create');
    }


    public function store(CompanyRequest $request)
    {
        Company::create($request->validated());

        return redirect()
            ->route('admin.companies.index')
            ->with('success', 'Company berhasil dibuat');
    }


    public function edit(Company $company)
    {
        return Inertia::render('Admin/Companies/Edit', [

            'company' => $company

        ]);
    }


    public function update(CompanyRequest $request, Company $company)
    {
        $company->update($request->validated());

        return redirect()
            ->route('admin.companies.index')
            ->with('success', 'Company berhasil diupdate');
    }


    public function destroy(Company $company)
    {
        $company->delete();

        return back();
    }

}
