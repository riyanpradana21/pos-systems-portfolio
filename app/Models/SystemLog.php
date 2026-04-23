<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemLog extends Model
{
    protected $fillable = [
        'user_id',
        'action',
        'module',
        'ip_address',
        'description',
        'session_id',
        'user_agent',
    ];

    protected $appends = ['device_trace']; // tambahkan ini

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getDeviceTraceAttribute()
    {
        $username = $this->user?->name ?? '-';

        return "{$this->ip_address} | {$username} - {$this->user_agent}";
    }
}