<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCashierRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [

            'saldo_awal' => 'required|numeric|min:0',

            'saldo_sistem' => 'required|numeric|min:0',

            'opened_at' => 'required|date',

            'uang_fisik'=> 'required|array',

            'uang_fisik.*.nominal'
                => 'required|numeric|min:1',

            'uang_fisik.*.qty'
                => 'required|numeric|min:1',

        ];
    }
}
