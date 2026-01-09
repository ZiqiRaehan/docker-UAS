<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Jadwal extends Model
{
    use HasFactory;

    // Menentukan kolom mana saja yang boleh diisi secara massal
    protected $fillable = [
        'maskapai_id', 
        'nomor_penerbangan', 
        'tujuan', 
        'waktu_keberangkatan', 
        'gate', 
        'status'
    ];

    /**
     * Relasi: Jadwal ini dimiliki oleh satu Maskapai
     */
    public function maskapai()
    {
        return $this->belongsTo(Maskapai::class);
    }
}