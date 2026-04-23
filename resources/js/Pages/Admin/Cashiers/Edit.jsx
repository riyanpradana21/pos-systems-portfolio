"use client";

import React from "react";
import { Head, useForm, usePage, Link } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function Edit() {
    const { session } = usePage().props;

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

    const formatDatetimeLocal = (value) => {
        if (!value) return "";

        return value.replace(" ", "T").slice(0, 16);
    };

    const mapUangFisik = () => {
        let result = {};

        session.uang_fisik.forEach((item) => {
            result[item.nominal] = item.qty;
        });

        return result;
    };

    /*
    |--------------------------------------------------------------------------
    | Form State
    |--------------------------------------------------------------------------
    */

    const { data, setData, put, processing, errors } = useForm({
        saldo_awal: session.saldo_awal,
        saldo_sistem: session.saldo_sistem,
        opened_at: formatDatetimeLocal(session.opened_at),
        uang_fisik: mapUangFisik(),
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

        put(`/admin/cashiers/${session.id}`, {
            saldo_awal: Number(data.saldo_awal),
            opened_at: data.opened_at,
            uang_fisik: cleaned,
        });
    };

    return (
        <>
            <Head title="Edit Buka Kasir - EasyPOS" />

            {/* INTERNAL STYLE SYSTEM */}

            <style>{`

                .saas-card {
                    background:#fff;
                    border-radius:16px;
                    padding:24px;
                    box-shadow:0 2px 12px rgba(0,0,0,.05);
                }

                .saas-page-header {
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                }

                .saas-header-left {
                    display:flex;
                    gap:16px;
                    align-items:center;
                }

                .saas-icon-box {
                    width:46px;
                    height:46px;
                    border-radius:12px;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    font-size:22px;
                    color:white;
                    background:linear-gradient(135deg,#0ea5e9,#0284c7);
                }

                .saas-title {
                    margin:0;
                    font-weight:600;
                }

                .saas-subtitle {
                    margin:0;
                    font-size:14px;
                    color:#888;
                }

                .modern-input {
                    border-radius:10px;
                    height:42px;
                }

                .modern-input:focus {
                    border-color:#0ea5e9;
                    box-shadow:0 0 0 2px rgba(14,165,233,.15);
                }

                .cash-grid-card {
                    background:#fafafa;
                    border-radius:12px;
                    padding:14px;
                    border:1px solid #eee;
                    transition:.2s;
                }

                .cash-grid-card:hover {
                    background:white;
                    border-color:#ddd;
                    transform:translateY(-2px);
                }

                .cash-total-box {
                    background:#f8fafc;
                    border-radius:12px;
                    padding:16px;
                    font-size:16px;
                }

            `}</style>

            <AdminLayout>
                <div className="container-fluid py-4">
                    {/* HEADER */}

                    <div className="saas-page-header saas-card">
                        <div className="saas-header-left">
                            <div className="saas-icon-box">
                                <i className="bi bi-pencil-square"></i>
                            </div>

                            <div>
                                <h5 className="saas-title">Edit Buka Kasir</h5>

                                <p className="saas-subtitle">
                                    Update saldo awal sebelum transaksi dimulai
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/admin/cashiers"
                            className="btn btn-danger text-white"
                        >
                            <i className="bi bi-arrow-left me-1"></i>
                            Kembali
                        </Link>
                    </div>

                    {/* FORM CARD */}

                    <div className="saas-card mt-4">
                        <form onSubmit={submit}>
                            <div className="row">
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
                                    <FormGroup label="Saldo Sistem">
                                        <input
                                            value={formatRupiah(
                                                data.saldo_sistem,
                                            )}
                                            disabled
                                            className="form-control modern-input"
                                            readOnly
                                        />
                                    </FormGroup>
                                </div>

                                <div className="col-md-6">
                                    <FormGroup label="Waktu Buka">
                                        <input
                                            type="datetime-local"
                                            value={formatDatetimeLocal(data.opened_at)}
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

                            {/* GRID */}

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

                            <div className="cash-total-box mt-4">
                                Total uang fisik:
                                <span className="ms-2 fw-semibold text-primary">
                                    Rp {totalUangFisik.toLocaleString()}
                                </span>
                                {selisih !== 0 && (
                                    <div className="mt-2 text-danger">
                                        Selisih:
                                        <strong className="ms-2">
                                            Rp {selisih.toLocaleString()}
                                        </strong>
                                    </div>
                                )}
                            </div>

                            {/* BUTTON */}

                            <div className="d-flex justify-content-end mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={processing}
                                >
                                    Update Data
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}

/*
|--------------------------------------------------------------------------
| Shared Component
|--------------------------------------------------------------------------
*/

const FormGroup = ({ label, children, error }) => (
    <div className="mb-3">
        <label className="fw-semibold mb-2 d-block">{label}</label>

        {children}

        {error && <small className="text-danger">{error}</small>}
    </div>
);
