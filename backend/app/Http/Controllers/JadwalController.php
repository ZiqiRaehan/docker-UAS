<?php

namespace App\Http\Controllers;

use App\Models\Jadwal;
use Illuminate\Http\Request;

class JadwalController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'maskapai_id' => 'required|exists:maskapais,id',
            'nomor_penerbangan' => 'required|string',
            'tujuan' => 'required|string',
            'waktu_keberangkatan' => 'required|date',
            'gate' => 'required|string',
            'status' => 'required|in:Scheduled,Delayed,Boarding,Gate Closed',
        ]);

        $jadwal = Jadwal::create($request->all());

        return response()->json([
            'status' => 'success',
            'message' => 'Jadwal berhasil ditambahkan',
            'data' => $jadwal
        ], 201);
    }

    public function index(Request $request)
{
    $query = Jadwal::with('maskapai');

    // Jika user memilih tanggal di frontend, baru kita filter
    if ($request->filled('tanggal')) {
        $query->whereDate('waktu_keberangkatan', $request->tanggal);
    }

    // Urutkan berdasarkan waktu terdekat
    $data = $query->orderBy('waktu_keberangkatan', 'asc')->get();

    return response()->json($data);
}
}