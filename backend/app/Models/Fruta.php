<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Fruta extends Model
{
    protected $fillable = ['nome', 'casca', 'polpa'];
}
