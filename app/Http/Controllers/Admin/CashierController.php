<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CashierSession;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Inertia\Inertia;

class CashierController extends Controller
{

    public function __construct()
    {
        $this->middleware('auth:web');
        $this->middleware('permission:buka-kasir.index')->only('index');
        $this->middleware('permission:buka-kasir.create')->only(['create', 'store']);
        $this->middleware('permission:buka-kasir.edit')->only(['edit', 'update']);
        $this->middleware('permission:buka-kasir.delete')->only('destroy');
    }

    /*
    |--------------------------------------------------------------------------
    | INDEX
    |--------------------------------------------------------------------------
    */

    public function index()
{
    $sessions = CashierSession::with('user')
        ->latest()
        ->paginate(10);

    return Inertia::render('Admin/Cashiers/Index', [
        'sessions' => $sessions
    ]);
}



    /*
    |--------------------------------------------------------------------------
    | CREATE
    |--------------------------------------------------------------------------
    */

    public function create()
{
    $user = Auth::user();

    // ambil saldo sistem dari transaksi kemarin
    $saldoSistem = DB::table('transaction_details')
        ->whereDate('created_at', Carbon::yesterday())
        ->sum('subtotal');

    // cek apakah kasir hari ini sudah dibuka
    $isOpen = CashierSession::where('user_id', $user->id)
        ->whereDate('opened_at', Carbon::today())
        ->where('is_open', true)
        ->exists();

    return inertia('Admin/Cashiers/Create', [
        'user' => $user,
        'saldo_sistem' => $saldoSistem,
        'is_open' => $isOpen,
        'message' => $isOpen ? 'Kasir sudah dibuka hari ini' : null
    ]);
}



    /*
    |--------------------------------------------------------------------------
    | STORE
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
{
    // dd($request->uang_fisik);
    $request->validate([
        'saldo_awal' => 'required|numeric|min:0',
        'saldo_sistem' => 'required|numeric|min:0',
        'opened_at' => 'required|date',
        'uang_fisik' => 'required|array|min:1',
    ]);

    $user = Auth::user();

    if (
        CashierSession::whereUserId($user->id)
            ->whereDate('opened_at', Carbon::today())
            ->exists()
    ) {
        return back()->withErrors([
            'error' => 'Kasir sudah dibuka hari ini'
        ]);
    }

    // ===============================
    // FORMAT DATA UANG FISIK
    // ===============================

    $uangFisik = collect($request->uang_fisik)
        ->filter(fn($qty) => $qty > 0)
        ->map(function ($qty, $nominal) {
            return [
                'nominal' => (int)$nominal,
                'qty' => (int)$qty,
                'total' => (int)$nominal * (int)$qty
            ];
        })
        ->values();

    // ===============================
    // TOTAL FISIK FINAL
    // ===============================

    $totalFisik = $uangFisik->sum('total');

    // ===============================
    // SIMPAN
    // ===============================

    CashierSession::create([
        'user_id' => $user->id,
        'saldo_awal' => $request->saldo_awal,
        'saldo_sistem' => $request->saldo_sistem,
        'uang_fisik' => $uangFisik,
        'total_fisik' => $totalFisik,
        'opened_at' => $request->opened_at,
        'is_open' => true
    ]);

    logActivity(
        'CREATE',
        'CASHIER_SESSION',
        'Membuka kasir dengan Jam Buka: ' . $request->opened_at
    );

    return redirect()
        ->route('admin.dashboard')
        ->with('success', 'Kasir berhasil dibuka');
}



    /*
|--------------------------------------------------------------------------
| EDIT
|--------------------------------------------------------------------------
*/

public function edit($id)
{
    $cashier = CashierSession::findOrFail($id);

    return Inertia::render('Admin/Cashiers/Edit', [
        'session' => $cashier
    ]);
}


/*
|--------------------------------------------------------------------------
| UPDATE
|--------------------------------------------------------------------------
*/

public function update(Request $request, $id)
{
    $cashier = CashierSession::findOrFail($id);

    logActivity(
        'UPDATE',   
        'CASHIER_SESSION',
        'Mengupdate session kasir dengan Jam Buka: ' . $request->opened_at
    );

    $request->validate([
        'saldo_awal' => 'required|numeric|min:0',
        'opened_at' => 'required|date',
        'uang_fisik' => 'required|array|min:1',
    ]);

    $uangFisik = collect($request->uang_fisik)
        ->filter(fn($qty) => $qty > 0)
        ->map(function ($qty, $nominal) {
            return [
                'nominal' => (int)$nominal,
                'qty' => (int)$qty,
                'total' => (int)$nominal * (int)$qty
            ];
        })
        ->values();

    $totalFisik = $uangFisik->sum('total');

    $cashier->update([
        'saldo_awal' => $request->saldo_awal,
        'opened_at' => $request->opened_at,
        'uang_fisik' => $uangFisik,
        'total_fisik' => $totalFisik
    ]);

    return redirect()
        ->route('admin.cashiers.index')
        ->with('success', 'Session berhasil diupdate');
}


/*
|--------------------------------------------------------------------------
| DELETE
|--------------------------------------------------------------------------
*/

public function destroy($id)
{
    $cashier = CashierSession::findOrFail($id);

    logActivity(
        'DELETE',
        'CASHIER_SESSION',
        'Menghapus session kasir dengan Jam Buka: ' . $cashier->opened_at
    );

    $cashier->delete();

    return redirect()
        ->route('admin.cashiers.index')
        ->with('success', 'Session berhasil dihapus');
}

}