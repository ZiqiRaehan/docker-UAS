<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Maskapai extends Model
{
    use HasFactory;

    // Menentukan kolom mana saja yang boleh diisi secara massal
    protected $fillable = ['nama', 'logo'];

    /**
     * Relasi: Satu Maskapai memiliki banyak Jadwal
     */
    public function jadwals()
    {
        return $this->hasMany(Jadwal::class);
    }
}