<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CashierSession extends Model
{
    use HasFactory;

    protected $table = 'cashier_sessions'; // sesuaikan nama tabel
    public $timestamps = true; // bisa false kalau tidak ada created_at/updated_at

    protected $fillable = [
        'user_id',
        'saldo_awal',
        'saldo_sistem',
        'uang_fisik',
        'opened_at',
        'closed_at',
        'is_open',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function getTotalFisikAttribute()
{
    $total = 0;

    foreach ($this->uang_fisik ?? [] as $nominal => $value) {

        if (is_array($value)) {
            $qty = $value['qty'] ?? 0;
        } else {
            $qty = $value;
        }

        $total += ((int) $nominal * (int) $qty);
    }

    return $total;
}

    protected $casts = [
        'uang_fisik' => 'array',
        'is_open' => 'boolean',
        'opened_at' => 'datetime',
        'closed_at' => 'datetime',
    ];
}