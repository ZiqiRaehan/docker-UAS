<?php

namespace App\Http\Controllers;

use App\Models\Maskapai;
use Illuminate\Http\Request;

class MaskapaiController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string',
            'logo' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        // Beri nama unik pada file gambar
        $namaLogo = time() . '_' . $request->nama . '.' . $request->logo->extension();
        
        // Pindahkan ke folder assets (karena sudah dimounting di docker-compose)
        $request->logo->move(storage_path('app/public/gambarmonologi'), $namaLogo);

        $maskapai = Maskapai::create([
            'nama' => $request->nama,
            'logo' => $namaLogo
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Maskapai berhasil ditambahkan',
            'data' => $maskapai
        ], 201);
    }

    public function index()
    {
        return response()->json(Maskapai::all());
    }
}