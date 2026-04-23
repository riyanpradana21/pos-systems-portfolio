"use client";

import React from "react";
import { Head, usePage, Link, router } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import Swal from "sweetalert2";

export default function Index() {
    const { gudangs = [] } = usePage().props;

    const showKonsinyasiColumn = gudangs.some((g) => g.is_konsinyasi === true);

    const showRusakColumn = gudangs.some((g) => g.is_barang_rusak === true);

    const showVirtualColumn = gudangs.some((g) => g.is_virtual === true);

    const handleDelete = (id) => {
        Swal.fire({
            title: "Hapus gudang?",
            text: "Data yang dihapus tidak bisa dikembalikan.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#f40808",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/admin/gudangs/${id}`);
            }
        });
    };

    return (
        <>
            <Head title="Gudangs - EasyPOS" />

            <AdminLayout>
                {/* HEADER */}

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
                                <i className="bi bi-building text-white fs-5"></i>
                            </div>

                            <div>
                                <h5 className="fw-semibold mb-1">Gudang Utama</h5>

                                <small className="text-muted">
                                    Manajemen data gudang perusahaan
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
                                    Gudang Utama
                                </li>
                            </ol>
                        </nav>
                    </div>

                    {/* BUTTON CREATE */}

                    <Link
                        href="/admin/gudangs/create"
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
                        Tambah Gudang
                    </Link>
                </div>

                {/* TABLE */}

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
                            <thead
                                style={{
                                    background: "#f8fafc",
                                    fontSize: "13px",
                                    color: "#64748b",
                                }}
                            >
                                <tr>
                                    <th>Nama Gudang</th>
                                    <th>Status</th>
                                    <th>Cabang</th>

                                    {showKonsinyasiColumn && (
                                        <th className="text-center">
                                            Konsinyasi
                                        </th>
                                    )}

                                    {showRusakColumn && (
                                        <th className="text-center">
                                            Barang Rusak
                                        </th>
                                    )}

                                    {showVirtualColumn && (
                                        <th className="text-center">Virtual</th>
                                    )}

                                    <th>Alamat</th>
                                    <th className="text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {gudangs.length > 0 ? (
                                    gudangs.map((g) => (
                                        <tr key={g.id}>
                                            <td className="fw-medium">
                                                {g.nama_gudang}
                                            </td>

                                            <td>
                                                <span
                                                    className={`badge ${
                                                        g.status
                                                            ? "bg-success"
                                                            : "bg-secondary"
                                                    }`}
                                                >
                                                    {g.status
                                                        ? "Aktif"
                                                        : "Tidak Aktif"}
                                                </span>
                                            </td>

                                            <td>{g.location?.nama ?? "-"}</td>

                                            {showKonsinyasiColumn && (
                                                <td className="text-center">
                                                    {g.is_konsinyasi
                                                        ? "✔"
                                                        : "-"}
                                                </td>
                                            )}

                                            {showRusakColumn && (
                                                <td className="text-center">
                                                    {g.is_barang_rusak
                                                        ? "✔"
                                                        : "-"}
                                                </td>
                                            )}

                                            {showVirtualColumn && (
                                                <td className="text-center">
                                                    {g.is_virtual ? "✔" : "-"}
                                                </td>
                                            )}

                                            <td>{g.alamat ?? "-"}</td>

                                            {/* ACTION */}

                                            <td className="text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    <Link
                                                        href={`/admin/gudangs/${g.id}/edit`}
                                                        className="btn btn-light btn-sm border"
                                                    >
                                                        <i className="bi bi-pencil-square text-primary"></i>
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(g.id)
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
                                            colSpan="7"
                                            className="text-center py-4 text-muted"
                                        >
                                            Belum ada data gudang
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
