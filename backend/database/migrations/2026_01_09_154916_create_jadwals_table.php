<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up() {
    Schema::create('jadwals', function (Blueprint $table) {
        $table->id();
        $table->foreignId('maskapai_id')->constrained('maskapais')->onDelete('cascade');
        $table->string('nomor_penerbangan');
        $table->string('tujuan');
        $table->dateTime('waktu_keberangkatan'); // Gabungan Tanggal & Jam
        $table->string('gate');
        $table->enum('status', ['Scheduled', 'Delayed', 'Boarding', 'Gate Closed']);
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down() {
        Schema::dropIfExists('jadwals');
    }
};
