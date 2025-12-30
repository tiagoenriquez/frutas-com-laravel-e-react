<?php

namespace App\Http\Controllers;

use App\Models\Fruta;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class FrutaController extends Controller
{
    public function atualizar(Request $request, int $id)
    {
        Fruta::find($id)->update($request->all());
        return response()->json('Fruta atualizada com sucesso');
    }

    public function excluir(int $id)
    {
        Fruta::find($id)->delete();
        return response()->json('Fruta excluída com sucesso');
    }

    public function inserir(Request $request)
    {
        Fruta::create($request->all());
        return response()->json('Fruta cadastrada com sucesso', Response::HTTP_CREATED);
    }

    public function listar()
    {
        return response()->json(Fruta::orderBy('nome')->get());
    }

    public function procurar(int $id)
    {
        return response()->json(Fruta::find($id));
    }
}
