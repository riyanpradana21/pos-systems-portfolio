"use client";

import React from "react";
import { Head, usePage, Link, router } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import Swal from "sweetalert2";

export default function Index() {
    const { locations = [] } = usePage().props;
    const showProductionColumn = locations.some((loc) => loc.is_production);

    const showTransferColumn = locations.some((loc) => loc.is_transfer);

    const handleDelete = (id) => {
        Swal.fire({
            title: "Hapus lokasi?",
            text: "Data yang dihapus tidak bisa dikembalikan.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#f40808",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/admin/locations/${id}`);
            }
        });
    };

    return (
        <>
            <Head title="Gudang Cabang - EasyPOS" />

            <AdminLayout>
                {/* ================= HEADER CARD ================= */}

                <div
                    className="shadow-sm mb-4"
                    style={{
                        background: "#fff",
                        borderRadius: "16px",
                        border: "1px solid #f1f3f5",
                        padding: "24px",
                    }}
                >
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                        {/* TITLE */}

                        <div className="d-flex align-items-center gap-3">
                            <div
                                style={{
                                    width: "44px",
                                    height: "44px",
                                    borderRadius: "14px",
                                    background:
                                        "linear-gradient(135deg,#0ea5e9,#0284c7)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <i className="bi bi-geo-alt text-white fs-5"></i>
                            </div>

                            <div>
                                <h5 className="fw-semibold mb-1">Gudang Cabang</h5>

                                <small className="text-muted">
                                    Manajemen data gudang cabang
                                </small>
                            </div>
                        </div>

                        {/* BREADCRUMB */}

                        <nav>
                            <ol
                                className="breadcrumb small mb-0"
                                style={{
                                    background: "#f8fafc",
                                    padding: "8px 12px",
                                    borderRadius: "10px",
                                }}
                            >
                                <li className="breadcrumb-item">
                                    <Link
                                        href="/dashboard"
                                        className="text-decoration-none text-muted"
                                    >
                                        Dashboard
                                    </Link>
                                </li>

                                <li className="breadcrumb-item active text-dark">
                                    Locations
                                </li>
                            </ol>
                        </nav>
                    </div>

                    {/* ACTION BUTTON */}

                    <Link
                        href="/admin/locations/create"
                        className="d-flex align-items-center justify-content-center px-4"
                        style={{
                            height: "42px",
                            borderRadius: "12px",
                            background:
                                "linear-gradient(135deg,#0ea5e9,#0284c7)",
                            color: "#fff",
                            fontWeight: "500",
                            textDecoration: "none",
                            width: "fit-content",
                        }}
                    >
                        <i className="bi bi-plus-lg me-2"></i>
                        Tambah Lokasi
                    </Link>
                </div>

                {/* ================= TABLE CARD ================= */}

                <div
                    className="shadow-sm"
                    style={{
                        borderRadius: "16px",
                        background: "#fff",
                        overflow: "hidden",
                        border: "1px solid #f1f3f5",
                    }}
                >
                    <div className="table-responsive">
                        <table className="table align-middle mb-0">
                            {/* HEADER */}

                            <thead
                                style={{
                                    background: "#f8fafc",
                                    fontSize: "13px",
                                    color: "#64748b",
                                }}
                            >
                                <tr>
                                    <th>Kode</th>
                                    <th>Nama</th>
                                    {showProductionColumn && (
                                        <th className="text-center">
                                            Produksi
                                        </th>
                                    )}

                                    {showTransferColumn && (
                                        <th className="text-center">
                                            Transfer
                                        </th>
                                    )}
                                    <th className="text-center">Aksi</th>
                                </tr>
                            </thead>

                            {/* BODY */}

                            <tbody>
                                {locations.length > 0 ? (
                                    locations.map((loc) => (
                                        <tr
                                            key={loc.id}
                                            style={{
                                                borderTop: "1px solid #f1f5f9",
                                            }}
                                        >
                                            <td>{loc.kode}</td>

                                            <td className="fw-medium">
                                                {loc.nama}
                                            </td>

                                            {showProductionColumn && (
                                                <td className="text-center">
                                                    {loc.is_production ? (
                                                        <span className="badge bg-success">
                                                            YES
                                                        </span>
                                                    ) : (
                                                        "-"
                                                    )}
                                                </td>
                                            )}

                                            {showTransferColumn && (
                                                <td className="text-center">
                                                    {loc.is_transfer ? (
                                                        <span className="badge bg-primary">
                                                            YES
                                                        </span>
                                                    ) : (
                                                        "-"
                                                    )}
                                                </td>
                                            )}

                                            {/* ACTION BUTTON */}

                                            <td className="text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    {/* EDIT */}

                                                    <Link
                                                        href={`/admin/locations/${loc.id}/edit`}
                                                        className="btn btn-light btn-sm border"
                                                    >
                                                        <i className="bi bi-pencil-square text-primary"></i>
                                                    </Link>

                                                    {/* DELETE */}

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(loc.id)
                                                        }
                                                        className="btn btn-light btn-sm border"
                                                    >
                                                        <i className="bi bi-trash text-danger"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-4 text-muted"
                                        >
                                            Belum ada data lokasi
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
