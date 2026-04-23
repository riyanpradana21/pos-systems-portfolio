"use client";

import React from "react";
import { useForm, Head } from "@inertiajs/react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function Create({ locations, companies }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        company_id: "",
        nama_gudang: "",
        status: true,
        location_id: "",
        is_konsinyasi: false,
        is_barang_rusak: false,
        is_virtual: false,
        alamat: "",
        catatan: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post("/admin/gudangs", {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Gudang berhasil dibuat!",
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
            <Head title="Tambah Gudang - EasyPOS" />

            {/* STYLE GLOBAL SAMA DENGAN LOCATIONS FORM */}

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
                    background:linear-gradient(135deg,#6366f1,#4f46e5);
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
                                <i className="bi bi-building"></i>
                            </div>

                            <div>
                                <h5 className="saas-title">Tambah Gudang</h5>

                                <p className="saas-subtitle">
                                    Tambahkan gudang baru perusahaan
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
                            <div className="row">
                                {/* NAMA GUDANG */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Nama Gudang
                                    </label>

                                    <input
                                        type="text"
                                        name="nama_gudang"
                                        className={`form-control modern-input ${
                                            errors.nama_gudang
                                                ? "is-invalid"
                                                : ""
                                        }`}
                                        placeholder="Gudang Utama"
                                        value={data.nama_gudang}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* STATUS */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        className="form-control modern-input"
                                        value={String(data.status)}
                                        onChange={(e) =>
                                            setData(
                                                "status",
                                                e.target.value === "true",
                                            )
                                        }
                                    >
                                        <option value="true">Aktif</option>
                                        <option value="false">
                                            Tidak Aktif
                                        </option>
                                    </select>
                                </div>

                                {/* Perusahaan */}

                                <div className="col-md-12 mb-4">
                                    <label className="form-label fw-semibold">
                                        Perusahaan
                                    </label>

                                    <select
                                        name="company_id"
                                        className={`form-control modern-input ${
                                            errors.company_id
                                                ? "is-invalid"
                                                : ""
                                        }`}
                                        value={data.company_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Pilih perusahaan
                                        </option>

                                        {companies.map((comp) => (
                                            <option
                                                key={comp.id}
                                                value={comp.id}
                                            >
                                                {comp.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* CHECKBOX GROUP */}

                                <div className="col-md-4 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            name="is_konsinyasi"
                                            className="me-2"
                                            checked={data.is_konsinyasi}
                                            onChange={handleChange}
                                        />
                                        Gudang Konsinyasi
                                    </label>
                                </div>

                                <div className="col-md-4 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            name="is_barang_rusak"
                                            className="me-2"
                                            checked={data.is_barang_rusak}
                                            onChange={handleChange}
                                        />
                                        Gudang Barang Rusak
                                    </label>
                                </div>

                                <div className="col-md-4 mb-3">
                                    <label className="role-box">
                                        <input
                                            type="checkbox"
                                            name="is_virtual"
                                            className="me-2"
                                            checked={data.is_virtual}
                                            onChange={handleChange}
                                        />
                                        Gudang Virtual
                                    </label>
                                </div>

                                {/* ALAMAT */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Alamat
                                    </label>

                                    <textarea
                                        rows="3"
                                        name="alamat"
                                        className="form-control modern-textarea"
                                        value={data.alamat}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* CATATAN */}

                                <div className="col-md-6 mb-4">
                                    <label className="form-label fw-semibold">
                                        Catatan
                                    </label>

                                    <textarea
                                        rows="3"
                                        name="catatan"
                                        className="form-control modern-textarea"
                                        value={data.catatan}
                                        onChange={handleChange}
                                    />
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
