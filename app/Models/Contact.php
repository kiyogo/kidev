<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'service',
        'message',
        'status',
        'date',
        'ip',
        'user_agent',
    ];

    protected function casts(): array
    {
        return [
            'date' => 'datetime',
        ];
    }
}
