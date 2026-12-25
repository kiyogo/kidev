<?php

declare(strict_types=1);

namespace App\Support\Data;

class NewsRepository extends CollectionRepository
{
    protected string $fileName = 'news.json';
}
