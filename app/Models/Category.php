<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'parent_id'
    ];

    /*
    =========================
    RELATION PRODUCTS
    =========================
    */

    public function products()
    {
        return $this->hasMany(Product::class);
    }

    /*
    =========================
    RELATION CHILDREN
    =========================
    */

    public function children()
    {
        return $this->hasMany(Category::class, 'parent_id');
    }

    /*
    =========================
    RELATION PARENT
    =========================
    */

    public function parent()
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }
}