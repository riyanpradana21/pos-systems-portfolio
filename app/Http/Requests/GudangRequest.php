<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class GudangRequest extends FormRequest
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
    public function rules(): array
    {
        return [

            'company_id' => 'required|exists:companies,id',

            'nama_gudang' => 'required|string|max:255',

            'status' => 'nullable|boolean',

            'is_konsinyasi' => 'nullable|boolean',

            'is_barang_rusak' => 'nullable|boolean',

            'is_virtual' => 'nullable|boolean',

            'alamat' => 'nullable|string',

            'catatan' => 'nullable|string',

        ];
    }
}
