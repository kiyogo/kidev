<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Support\Data\ContactRepository;
use Illuminate\Http\Request;

class ContactsController extends BaseAdminController
{
    public function index(Request $request)
    {
        return $this->adminView($request, 'admin.contacts.index', [
            'contacts' => (new ContactRepository())->all(),
        ]);
    }
}
