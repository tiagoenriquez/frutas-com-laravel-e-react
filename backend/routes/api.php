<?php

use App\Http\Controllers\FrutaController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::controller(FrutaController::class)->prefix('/frutas')->group(function () {
    Route::get('/', 'listar');
    Route::get('/{id}', 'procurar');
    Route::post('/', 'inserir');
    Route::put('/{id}', 'atualizar');
    Route::delete('/{id}', 'excluir');
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
