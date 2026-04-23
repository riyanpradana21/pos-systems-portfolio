"use client";

import React from "react";
import { useForm, Head } from "@inertiajs/react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function Create({ categories, gudangs }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        kode: "",
        nama: "",
        gudang_id: null,
        category_ids: [], // wajib array
        catatan: "",
        is_production: false,
        is_transfer: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post("/admin/locations", {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Lokasi berhasil dibuat!",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });

                reset();
            },
        });
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setData(name, type === "checkbox" ? checked : value);
    };

    const handleBack = () => window.history.back();

    return (
        <>
            <Head title="Tambah Gudang Cabang - EasyPOS" />

            <style>
                {`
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

                .modern-textarea:focus{
                    border-color:#6366f1;
                    box-shadow:0 0 0 3px rgba(99,102,241,.15);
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
                `}
            </style>

            <AdminLayout>
                <div className="container-fluid py-4">
                    {/* HEADER */}

                    <div className="saas-page-header saas-card">
                        <div className="saas-header-left">
                            <div className="saas-icon-box">
                                <i className="bi bi-geo-alt"></i>
                            </div>

                            <div>
                                <h5 className="saas-title">
                                    Tambah Gudang Cabang
                                </h5>

                                <p className="saas-subtitle">
                                    Tambahkan gudang cabang baru
                                </p>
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
                            {/* GRID */}

                            <div className="row">
                                {/* KODE */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Kode Lokasi
                                    </label>

                                    <input
                                        type="text"
                                        name="kode"
                                        className={`form-control modern-input ${
                                            errors.kode ? "is-invalid" : ""
                                        }`}
                                        placeholder="Contoh : GDG-01"
                                        value={data.kode}
                                        onChange={handleChange}
                                    />

                                    {errors.kode && (
                                        <div className="invalid-feedback">
                                            {errors.kode}
                                        </div>
                                    )}
                                </div>

                                {/* CATEGORY */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Kategori
                                    </label>

                                    {/* INPUT SELECT + BUTTON */}
                                    <div className="d-flex gap-2">
                                        <select
                                            className="form-control modern-input"
                                            value={""}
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

                                    {/* LIST KATEGORI TERPILIH */}
                                    <div className="mt-3 d-flex flex-wrap gap-2">
                                        {data.category_ids?.map((id) => {
                                            const cat = categories.find(
                                                (c) => c.id === id,
                                            );

                                            return (
                                                <div
                                                    key={id}
                                                    className="badge bg-light text-dark px-3 py-2 d-flex align-items-center"
                                                    style={{
                                                        borderRadius: "10px",
                                                        fontSize: "14px",
                                                        border: "1px solid #ddd",
                                                    }}
                                                >
                                                    {cat?.name}

                                                    <span
                                                        onClick={() =>
                                                            setData(
                                                                "category_ids",
                                                                data.category_ids.filter(
                                                                    (x) =>
                                                                        x !==
                                                                        id,
                                                                ),
                                                            )
                                                        }
                                                        style={{
                                                            cursor: "pointer",
                                                            marginLeft: "8px",
                                                            fontWeight: "bold",
                                                            color: "#dc3545",
                                                        }}
                                                    >
                                                        ×
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <small className="text-muted">
                                        Bisa pilih lebih dari satu kategori
                                    </small>
                                </div>

                                {/* NAMA */}

                                <div className="col-md-12 mb-4">
                                    <label className="form-label fw-semibold">
                                        Nama Lokasi
                                    </label>

                                    <input
                                        type="text"
                                        name="nama"
                                        className={`form-control modern-input ${
                                            errors.nama ? "is-invalid" : ""
                                        }`}
                                        placeholder="Nama lokasi"
                                        value={data.nama}
                                        onChange={handleChange}
                                    />

                                    {errors.nama && (
                                        <div className="invalid-feedback">
                                            {errors.nama}
                                        </div>
                                    )}
                                </div>

                                {/* GUDANG UTAMA */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Gudang Utama
                                    </label>

                                    <select
                                        name="gudang_id"
                                        className={`form-control modern-input ${
                                            errors.gudang_id ? "is-invalid" : ""
                                        }`}
                                        value={data.gudang_id || ""}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Pilih gudang utama
                                        </option>

                                        {gudangs.map((g) => (
                                            <option key={g.id} value={g.id}>
                                                {g.nama_gudang}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.gudang_id && (
                                        <div className="invalid-feedback">
                                            {errors.gudang_id}
                                        </div>
                                    )}
                                </div>

                                {/* CATATAN */}

                                <div className="col-md-12 mb-4">
                                    <label className="form-label fw-semibold">
                                        Catatan
                                    </label>

                                    <textarea
                                        rows="4"
                                        name="catatan"
                                        className="form-control modern-textarea"
                                        placeholder="Catatan tambahan"
                                        value={data.catatan}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* CHECKBOX */}

                                <div className="col-md-6 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            name="is_production"
                                            className="me-2"
                                            checked={data.is_production}
                                            onChange={handleChange}
                                        />
                                        Lokasi Produksi
                                    </label>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            name="is_transfer"
                                            className="me-2"
                                            checked={data.is_transfer}
                                            onChange={handleChange}
                                        />
                                        Lokasi Transfer
                                    </label>
                                </div>
                            </div>

                            {/* ACTION */}

                            <div className="d-flex justify-content-end gap-2 border-top pt-3">
                                <button
                                    type="button"
                                    className="btn btn-warning"
                                    onClick={() => reset()}
                                >
                                    Reset
                                </button>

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
            </AdminLayout>
        </>
    );
}
