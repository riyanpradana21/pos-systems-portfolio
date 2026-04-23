<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LocationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules()
    {
        return [
            'kode' => 'required|max:50',
            'nama' => 'required|max:150',
            'category_ids' => 'nullable|array',
            'category_ids.*' => 'exists:categories,id',

            'gudang_id' => 'nullable|exists:gudangs,id',
            'catatan' => 'nullable|string',
            

            'is_production' => 'nullable|boolean',
            'is_transfer' => 'nullable|boolean'
        ];
    }
}
