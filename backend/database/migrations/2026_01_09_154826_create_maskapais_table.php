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
    Schema::create('maskapais', function (Blueprint $table) {
        $table->id();
        $table->string('nama');
        $table->string('logo')->nullable(); 
        $table->timestamps(); // Ini akan otomatis membuat created_at & updated_at
    });
}

    /**
     * Reverse the migrations.
     */
    public function down() {
        Schema::dropIfExists('maskapais');
    }
};
