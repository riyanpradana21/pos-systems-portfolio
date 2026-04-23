<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    protected $fillable = [
        'kode',
        'nama',
        'gudang_id',
        'category_ids',
        'catatan',
        'is_production',
        'is_transfer'
    ];

    protected $casts = [
        'category_ids' => 'array',
        'is_production' => 'boolean',
        'is_transfer' => 'boolean'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function gudang()
{
    return $this->belongsTo(Gudang::class);
}
    
    public function getCategoryNamesAttribute()
{
    if (!$this->category_ids) {
        return [];
    }

    return \App\Models\Category::whereIn(
        'id',
        $this->category_ids
    )->pluck('name');
}
}