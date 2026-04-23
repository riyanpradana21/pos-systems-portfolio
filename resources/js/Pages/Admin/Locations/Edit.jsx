"use client";

import React from "react";
import { useForm, Head } from "@inertiajs/react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function Edit({ location, categories }) {
    const { data, setData, put, processing, errors } = useForm({
        kode: location.kode ?? "",
        nama: location.nama ?? "",
        category_ids: location.category_ids ?? [],
        catatan: location.catatan ?? "",
        is_production: location.is_production ?? false,
        is_transfer: location.is_transfer ?? false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        put(`/admin/locations/${location.id}`, {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Lokasi berhasil diperbarui!",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
        });
    };

    const handleBack = () => window.history.back();

    return (
        <>
            <Head title="Edit Lokasi - EasyPOS" />

            <style>{`

                .saas-page-header{
                    padding:22px 24px;
                    border-bottom:1px solid #f1f5f9;
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    background:white;
                    border-radius:14px;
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
                    background:linear-gradient(135deg,#0ea5e9,#0284c7);
                }

                .saas-card{
                    background:white;
                    border-radius:14px;
                    padding:28px;
                    box-shadow:0 1px 2px rgba(0,0,0,.04);
                    border:1px solid #f1f5f9;
                }

                .modern-input{
                    height:46px;
                    border-radius:12px;
                    border:1px solid #e5e7eb;
                }

                .modern-input:focus{
                    border-color:#6366f1;
                    box-shadow:0 0 0 3px rgba(99,102,241,.15);
                }

                .modern-textarea{
                    border-radius:12px;
                    border:1px solid #e5e7eb;
                }

                .role-box{
                    border:1px solid #e5e7eb;
                    border-radius:12px;
                    padding:10px 14px;
                    cursor:pointer;
                    transition:.2s;
                    display:flex;
                    align-items:center;
                }

                .role-box:hover{
                    border-color:#6366f1;
                    background:#f9fafb;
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
                                <h5 className="mb-0 fw-semibold">
                                    Edit Lokasi
                                </h5>

                                <small className="text-muted">
                                    Update data lokasi toko atau gudang
                                </small>
                            </div>
                        </div>

                        <button
                            onClick={handleBack}
                            className="btn btn-light border"
                        >
                            <i className="bi bi-arrow-left me-1"></i>
                            Kembali
                        </button>
                    </div>

                    {/* FORM */}

                    <div className="saas-card mt-4">
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                {/* KODE */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Kode Lokasi
                                    </label>

                                    <input
                                        className="form-control modern-input"
                                        value={data.kode}
                                        onChange={(e) =>
                                            setData("kode", e.target.value)
                                        }
                                    />
                                </div>

                                {/* NAMA */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Nama Lokasi
                                    </label>

                                    <input
                                        className="form-control modern-input"
                                        value={data.nama}
                                        onChange={(e) =>
                                            setData("nama", e.target.value)
                                        }
                                    />
                                </div>

                                {/* CATEGORY CHIP SELECTOR */}

                                <div className="col-md-12 mb-4">
                                    <label className="form-label fw-semibold">
                                        Kategori
                                    </label>

                                    <div className="d-flex gap-2">
                                        <select
                                            className="form-control modern-input"
                                            onChange={(e) => {
                                                const selected = parseInt(
                                                    e.target.value,
                                                );

                                                if (
                                                    selected &&
                                                    !data.category_ids.includes(
                                                        selected,
                                                    )
                                                ) {
                                                    setData("category_ids", [
                                                        ...data.category_ids,
                                                        selected,
                                                    ]);
                                                }
                                            }}
                                        >
                                            <option value="">
                                                Pilih kategori
                                            </option>

                                            {categories.map((cat) => (
                                                <option
                                                    key={cat.id}
                                                    value={cat.id}
                                                >
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>

                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className="mt-3 d-flex flex-wrap gap-2">
                                        {(data.category_ids || []).map((id) => {
                                            const cat = categories.find(
                                                (c) =>
                                                    String(c.id) === String(id),
                                            );

                                            return (
                                                <div
                                                    key={id}
                                                    className="badge border bg-light text-dark px-3 py-2"
                                                >
                                                    {cat?.name ||
                                                        "Kategori tidak ditemukan"}

                                                    <span
                                                        onClick={() =>
                                                            setData(
                                                                "category_ids",
                                                                data.category_ids.filter(
                                                                    (x) =>
                                                                        String(
                                                                            x,
                                                                        ) !==
                                                                        String(
                                                                            id,
                                                                        ),
                                                                ),
                                                            )
                                                        }
                                                        style={{
                                                            marginLeft: "8px",
                                                            cursor: "pointer",
                                                            color: "red",
                                                        }}
                                                    >
                                                        ×
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* CATATAN */}

                                <div className="col-md-12 mb-4">
                                    <label className="form-label fw-semibold">
                                        Catatan
                                    </label>

                                    <textarea
                                        rows="4"
                                        className="form-control modern-textarea"
                                        value={data.catatan}
                                        onChange={(e) =>
                                            setData("catatan", e.target.value)
                                        }
                                    />
                                </div>

                                {/* CHECKBOX */}

                                <div className="col-md-6 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            className="me-2"
                                            checked={data.is_production}
                                            onChange={(e) =>
                                                setData(
                                                    "is_production",
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        Gudang Produksi
                                    </label>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            className="me-2"
                                            checked={data.is_transfer}
                                            onChange={(e) =>
                                                setData(
                                                    "is_transfer",
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        Gudang Transfer
                                    </label>
                                </div>
                            </div>

                            {/* ACTION */}

                            <div className="d-flex justify-content-end gap-2 border-top pt-3">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Updating...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-save me-2"></i>
                                            Update Data
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
