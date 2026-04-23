<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PurchaseOrder extends Model
{
    protected $fillable = [

        'po_number',

        'company_id',

        'from_warehouse_id',

        'to_warehouse_id',

        'created_by',

        'status',

        'notes'

    ];


    public function items()
    {
        return $this->hasMany(PurchaseOrderItem::class);
    }


    public function fromWarehouse()
    {
        return $this->belongsTo(Gudang::class, 'from_warehouse_id');
    }


    public function toWarehouse()
    {
        return $this->belongsTo(Gudang::class, 'to_warehouse_id');
    }
}
