<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gudang extends Model
{
    protected $fillable = [
        'company_id',

        'nama_gudang',

        'status',

        // 'location_id',

        'is_konsinyasi',

        'is_barang_rusak',

        'is_virtual',

        'alamat',

        'catatan'

    ];

    // public function location()
    // {
    //     return $this->belongsTo(Location::class);
    // }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }
}
