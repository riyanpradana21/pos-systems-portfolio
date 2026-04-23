<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreSubCategoryRequest extends FormRequest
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

        'parent_id' => 'nullable|exists:categories,id',

        'level_2' => 'nullable|array',
        'level_3' => 'nullable|array',
        'level_4' => 'nullable|array',
        'level_5' => 'nullable|array',

        'level_2.*.name' => 'nullable|string|max:255',
        'level_3.*.name' => 'nullable|string|max:255',
        'level_4.*.name' => 'nullable|string|max:255',
        'level_5.*.name' => 'nullable|string|max:255',

        'level_2.*.description' => 'nullable|string|max:1000',
        'level_3.*.description' => 'nullable|string|max:1000',
        'level_4.*.description' => 'nullable|string|max:1000',
        'level_5.*.description' => 'nullable|string|max:1000',

    ];
}
}
