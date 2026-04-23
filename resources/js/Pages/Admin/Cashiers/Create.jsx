"use client";

import React from "react";
import { Head, useForm, usePage, Link } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import NavbarBackend from "../../../Components/Navbar";
import Swal from "sweetalert2";
import { useEffect } from "react";

export default function Create() {
    const { saldo_sistem, is_open, message } = usePage().props;

    useEffect(() => {
        if (is_open && message) {
            Swal.fire({
                icon: "info",
                title: "Kasir Sudah Dibuka",
                text: message,
                confirmButtonText: "Menuju Dashboard",
            }).then(() => {
                window.location.href = "/admin/dashboard";
            });
        }
    }, []);

    const denominations = [
        100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100,
    ];

    /*
    |--------------------------------------------------------------------------
    | Helpers
    |--------------------------------------------------------------------------
    */

    const formatRupiah = (value) =>
        value ? Number(value).toLocaleString("id-ID") : "";

    const unformatRupiah = (value) => value.replace(/\./g, "");

    const getDeviceTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        return now.toISOString().slice(0, 16);
    };

    /*
    |--------------------------------------------------------------------------
    | Form State
    |--------------------------------------------------------------------------
    */

    const { data, setData, post, processing, errors } = useForm({
        saldo_awal: "",
        saldo_sistem,
        opened_at: getDeviceTime(),
        uang_fisik: {},
    });

    /*
    |--------------------------------------------------------------------------
    | Handlers
    |--------------------------------------------------------------------------
    */

    const handleSaldoAwalChange = (e) => {
        const raw = unformatRupiah(e.target.value);

        if (!isNaN(raw)) {
            setData("saldo_awal", raw);
        }
    };

    const handleQtyChange = (nominal, value) => {
        setData("uang_fisik", {
            ...data.uang_fisik,
            [nominal]: value === "" ? "" : Number(value),
        });
    };

    /*
    |--------------------------------------------------------------------------
    | Calculations
    |--------------------------------------------------------------------------
    */

    const totalUangFisik = Object.entries(data.uang_fisik ?? {}).reduce(
        (sum, [nominal, qty]) => sum + nominal * (qty || 0),
        0,
    );

    const selisih = totalUangFisik - (Number(data.saldo_awal) || 0);

    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const submit = (e) => {
        e.preventDefault();

        const cleaned = {};

        Object.entries(data.uang_fisik ?? {}).forEach(([nominal, qty]) => {
            if (qty > 0) {
                cleaned[nominal] = Number(qty);
            }
        });

        post("/admin/cashiers", {
            transform: (formData) => ({
                ...formData,
                saldo_awal: Number(formData.saldo_awal || 0),
                uang_fisik: cleaned,
            }),

            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Kasir berhasil dibuka",
                    text: "Silakan lanjut ke dashboard",
                    confirmButtonText: "Menuju Dashboard",
                    confirmButtonColor: "#6366f1",
                    allowOutsideClick: false,
                }).then((result) => {
                    if (result.isConfirmed) {
                        window.location.href = "/admin/dashboard";
                    }
                });
            },

            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Gagal membuka kasir",
                    text: "Periksa kembali input Anda",
                });
            },
        });
    };

    /*
    |--------------------------------------------------------------------------
    | Block if already opened
    |--------------------------------------------------------------------------
    */

    if (is_open) {
        return (
            <AdminLayout>
                <div className="container py-4">
                    <div className="alert alert-success">
                        Kasir sudah dibuka
                    </div>

                    <Link href="/admin/dashboard" className="btn btn-primary">
                        Menuju Ke Dashboard
                    </Link>
                </div>
            </AdminLayout>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Render Page
    |--------------------------------------------------------------------------
    */

    return (
        <>
            <NavbarBackend />
            <style>
                {`
.saas-page-header{
    padding:14px 18px;
    border-bottom:1px solid #f1f5f9;
    display:flex;
    justify-content:space-between;
    align-items:center;
    background:white;
}

.saas-header-left{
    display:flex;
    align-items:center;
    gap:14px;
}

.saas-icon-box{
    width:44px;
    height:44px;
    border-radius:12px;
    display:flex;
    align-items:center;
    justify-content:center;
    color:white;
    font-size:18px;
}

.saas-title{
    margin:0;
    font-weight:600;
}

.saas-subtitle{
    font-size:13px;
    color:#6b7280;
    margin:0;
}

.saas-card{
    background:white;
    border-radius:14px;
    padding:18px 22px;
    box-shadow:0 1px 2px rgba(0,0,0,.04);
    border:1px solid #f1f5f9;
}

.modern-input {
    height:46px;
    border-radius:12px;
    border:1px solid #e5e7eb;
    background:#ffffff;
    transition:.2s;
}

.modern-input:focus{
    border-color:#6366f1;
    box-shadow:0 0 0 3px rgba(99,102,241,.15);
}

.cash-grid-card{
    border:1px solid #f1f5f9;
    border-radius:12px;
    padding:14px;
    background:white;
    transition:.2s;
}

.cash-grid-card:hover{
    border-color:#6366f1;
    background:#fafafa;
}

.cash-total-box{
    background:#f8fafc;
    border:1px solid #e2e8f0;
    border-radius:12px;
    padding:18px;
}
`}
            </style>
            <Head title="Buka Kasir - EasyPOS" />
            <div className="py-4 d-flex justify-content-center">
                <div style={{ maxWidth: "980px", width: "100%" }}>
                    {/* HEADER */}

                    <div className="saas-page-header saas-card">
                        <div className="saas-header-left">
                            <div className="saas-icon-box bg-primary">
                                <i className="bi bi-cash-stack"></i>
                            </div>

                            <div>
                                <h5 className="saas-title">Buka Kasir</h5>

                                <p className="saas-subtitle">
                                    Input saldo awal sebelum transaksi dimulai
                                </p>
                            </div>
                        </div>

                        {is_open && (
                            <Link
                                href="/admin/cashiers"
                                className="btn btn-danger text-white"
                            >
                                <i className="bi bi-arrow-left me-1"></i>
                                Kembali
                            </Link>
                        )}
                    </div>

                    {/* FORM CARD */}

                    <div className="saas-card mt-3">
                        <form onSubmit={submit}>
                            <div className="row">
                                <div className="col-md-6">
                                    <FormGroup label="Saldo Sistem">
                                        <input
                                            value={formatRupiah(saldo_sistem)}
                                            disabled
                                            className="form-control modern-input"
                                        />
                                    </FormGroup>
                                </div>

                                <div className="col-md-6">
                                    <FormGroup
                                        label="Saldo Awal"
                                        error={errors.saldo_awal}
                                    >
                                        <input
                                            value={formatRupiah(
                                                data.saldo_awal,
                                            )}
                                            onChange={handleSaldoAwalChange}
                                            className="form-control modern-input"
                                        />
                                    </FormGroup>
                                </div>

                                <div className="col-md-6">
                                    <FormGroup label="Waktu Buka">
                                        <input
                                            type="datetime-local"
                                            value={data.opened_at}
                                            onChange={(e) =>
                                                setData(
                                                    "opened_at",
                                                    e.target.value,
                                                )
                                            }
                                            className="form-control modern-input"
                                        />
                                    </FormGroup>
                                </div>
                            </div>

                            {/* UANG FISIK */}

                            <div className="mt-4">
                                <label className="fw-semibold mb-3">
                                    Uang Fisik
                                </label>

                                <div className="row g-3">
                                    {denominations.map((nominal) => {
                                        const qty =
                                            data.uang_fisik[nominal] ?? "";

                                        const subtotal = (qty || 0) * nominal;

                                        return (
                                            <div
                                                key={nominal}
                                                className="col-xl-3 col-md-4 col-6"
                                            >
                                                <div className="cash-grid-card">
                                                    <div className="fw-semibold mb-2">
                                                        Rp{" "}
                                                        {nominal.toLocaleString()}
                                                    </div>

                                                    <input
                                                        type="number"
                                                        min="0"
                                                        value={qty}
                                                        placeholder="Jumlah"
                                                        onChange={(e) =>
                                                            handleQtyChange(
                                                                nominal,
                                                                e.target.value,
                                                            )
                                                        }
                                                        className="form-control modern-input"
                                                    />

                                                    <small className="text-muted d-block mt-2">
                                                        Subtotal
                                                    </small>

                                                    <div className="fw-semibold text-primary">
                                                        Rp{" "}
                                                        {subtotal.toLocaleString()}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* TOTAL */}

                            <div className="alert mt-4 border">
                                Total uang fisik:
                                <span className="ms-2 fw-semibold text-primary">
                                    Rp {totalUangFisik.toLocaleString()}
                                </span>
                                {selisih !== 0 && (
                                    <div className="mt-2 text-danger">
                                        Selisih dengan saldo awal:
                                        <strong className="ms-2">
                                            Rp {selisih.toLocaleString()}
                                        </strong>
                                    </div>
                                )}
                            </div>

                            {/* SUBMIT */}

                            <div className="d-flex justify-content-end mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-save me-2"></i>
                                            Simpan Data
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

/*
|--------------------------------------------------------------------------
| FormGroup Component
|--------------------------------------------------------------------------
*/

const FormGroup = ({ label, children, error }) => (
    <div className="mb-3">
        <label className="fw-semibold mb-2 d-block">{label}</label>

        {children}

        {error && <small className="text-danger">{error}</small>}
    </div>
);
