<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class AdminBranchController extends Controller
{
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'branch' => ['required', 'string', 'max:60'],
        ]);

        $branch = $validated['branch'];
        $request->session()->put('admin_branch', $branch);

        $label = $branch === 'all' ? 'All Branches' : "{$branch} Branch";

        return back()->with('success', "Switched view to {$label}.");
    }
}
