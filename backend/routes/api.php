<?php

use App\Http\Controllers\MaskapaiController;
use App\Http\Controllers\JadwalController;
use Illuminate\Support\Facades\Route;

// Endpoint Admin
Route::post('/admin/maskapai', [MaskapaiController::class, 'store']);
Route::post('/admin/jadwal', [JadwalController::class, 'store']);

// Endpoint User & Admin (List Maskapai & Jadwal)
Route::get('/maskapai', [MaskapaiController::class, 'index']);
Route::get('/jadwal', [JadwalController::class, 'index']);