"use client";

import React, { useState } from "react";
import { Head, usePage, Link } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import Swal from "sweetalert2";

export default function Index() {
    const { sessions = { data: [] } } = usePage().props;
    // const { cashiers } = usePage().props;
    const [selectedSession, setSelectedSession] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const denominations = [
        100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100,
    ];

    const getTotalFisik = (uangFisik) => {
        if (!uangFisik) return 0;

        return uangFisik.reduce((sum, item) => {
            return sum + Number(item.total);
        }, 0);
    };

    const formatDatetime = (value) => {
        if (!value) return "-";

        const date = new Date(value.replace(" ", "T"));

        return date.toLocaleString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Yakin hapus session kasir?",
            text: "Data yang dihapus tidak bisa dikembalikan.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#f40808",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/admin/cashiers/${id}`);
            }
        });
    };

    const openModal = (session) => {
        setSelectedSession(session);
        setShowModal(true);
    };

    return (
        <>
            <Head title="Cashiers - EasyPOS" />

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
                    {/* TOP SECTION */}

                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                        <div className="d-flex align-items-center gap-3">
                            {/* ICON */}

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
                                <i className="bi bi-cash-stack text-white fs-5"></i>
                            </div>

                            {/* TITLE */}

                            <div>
                                <h5 className="fw-semibold mb-1">
                                    Cashier Sessions
                                </h5>

                                <small className="text-muted">
                                    Monitoring aktivitas buka & tutup kasir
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
                                        href="/admin/dashboard"
                                        className="text-decoration-none text-muted"
                                    >
                                        Dashboard
                                    </Link>
                                </li>

                                <li className="breadcrumb-item active text-dark">
                                    Cashiers
                                </li>
                            </ol>
                        </nav>
                    </div>

                    {/* ACTION BUTTON */}

                    <div className="d-flex align-items-center gap-3 flex-wrap">
                        <Link
                            href="/admin/cashiers/create"
                            className="d-flex align-items-center justify-content-center px-4"
                            style={{
                                height: "42px",
                                borderRadius: "12px",
                                background:
                                    "linear-gradient(135deg,#0ea5e9,#0284c7)",
                                color: "#fff",
                                fontWeight: "500",
                                textDecoration: "none",
                            }}
                        >
                            <i className="bi bi-plus-lg me-2"></i>
                            Buka Kasir
                        </Link>
                    </div>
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
                            <thead
                                style={{
                                    background: "#f8fafc",
                                    fontSize: "13px",
                                    color: "#64748b",
                                }}
                            >
                                <tr>
                                    <th className="py-2">Kasir</th>
                                    <th className="py-2">Saldo Awal</th>
                                    <th className="py-2">Saldo Sistem</th>
                                    <th className="py-2">Total Fisik</th>
                                    <th className="py-2">Tanggal Buka</th>
                                    <th className="py-2 text-center">Status</th>
                                    <th className="py-2 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sessions.data.length > 0 ? (
                                    sessions.data.map((session) => (
                                        <tr
                                            key={session.id}
                                            style={{
                                                borderTop: "1px solid #f1f5f9",
                                            }}
                                        >
                                            <td className="py-2 fw-medium">
                                                {session.user?.name ?? "-"}
                                            </td>

                                            <td className="py-2">
                                                Rp{" "}
                                                {Number(
                                                    session.saldo_awal,
                                                ).toLocaleString()}
                                            </td>

                                            <td className="py-2">
                                                Rp{" "}
                                                {Number(
                                                    session.saldo_sistem,
                                                ).toLocaleString()}
                                            </td>

                                            <td className="py-2 fw-semibold">
                                                Rp{" "}
                                                {Array.isArray(
                                                    session.uang_fisik,
                                                )
                                                    ? getTotalFisik(
                                                          session.uang_fisik,
                                                      ).toLocaleString("id-ID")
                                                    : "0"}
                                            </td>

                                            <td className="py-2 text-muted">
                                                {formatDatetime(
                                                    session.opened_at,
                                                )}
                                            </td>

                                            <td className="text-center py-2">
                                                <span
                                                    className={`badge rounded-pill px-3 ${
                                                        session.is_open
                                                            ? "bg-success"
                                                            : "bg-secondary"
                                                    }`}
                                                >
                                                    {session.is_open
                                                        ? "OPEN"
                                                        : "CLOSED"}
                                                </span>
                                            </td>

                                            <td className="text-center py-2">
                                                <div className="d-flex justify-content-center gap-2">
                                                    {/* DETAIL */}

                                                    <button
                                                        className="btn btn-light btn-sm border"
                                                        onClick={() =>
                                                            openModal(session)
                                                        }
                                                    >
                                                        <i className="bi bi-receipt text-primary"></i>
                                                    </button>

                                                    {/* EDIT */}

                                                    <Link
                                                        href={`/admin/cashiers/${session.id}/edit`}
                                                        className="btn btn-light btn-sm border"
                                                    >
                                                        <i className="bi bi-pencil-square text-primary"></i>
                                                    </Link>

                                                    {/* DELETE */}

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                session.id,
                                                            )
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
                                            Belum ada sesi kasir
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {showModal && selectedSession && (
                            <>
                                <div className="modal fade show d-block saas-modal">
                                    <div className="modal-dialog modal-lg modal-dialog-centered">
                                        <div className="modal-content saas-modal-content">
                                            {/* HEADER */}
                                            <div className="saas-modal-header">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="saas-icon-box">
                                                        <i className="bi bi-receipt"></i>
                                                    </div>

                                                    <div>
                                                        <h5 className="mb-0 fw-semibold">
                                                            Detail Session Kasir
                                                        </h5>

                                                        <small className="text-muted">
                                                            Periode :{" "}
                                                            {new Date(
                                                                selectedSession.opened_at,
                                                            ).toLocaleString(
                                                                "id-ID",
                                                            )}
                                                            {" | "}
                                                            {selectedSession
                                                                .user?.name ??
                                                                "-"}
                                                        </small>
                                                    </div>
                                                </div>

                                                <button
                                                    className="btn-close"
                                                    onClick={() =>
                                                        setShowModal(false)
                                                    }
                                                />
                                            </div>

                                            {/* BODY */}
                                            <div className="modal-body">
                                                <div className="table-responsive">
                                                    <table className="table saas-table align-middle">
                                                        <thead>
                                                            <tr>
                                                                <th>Nominal</th>
                                                                <th>Qty</th>
                                                                <th>
                                                                    Subtotal
                                                                </th>
                                                            </tr>
                                                        </thead>

                                                        <tbody>
                                                            {Array.isArray(
                                                                selectedSession.uang_fisik,
                                                            ) &&
                                                            selectedSession
                                                                .uang_fisik
                                                                .length > 0 ? (
                                                                selectedSession.uang_fisik.map(
                                                                    (
                                                                        item,
                                                                        index,
                                                                    ) => (
                                                                        <tr
                                                                            key={
                                                                                index
                                                                            }
                                                                        >
                                                                            <td>
                                                                                Rp{" "}
                                                                                {Number(
                                                                                    item.nominal,
                                                                                ).toLocaleString(
                                                                                    "id-ID",
                                                                                )}
                                                                            </td>

                                                                            <td>
                                                                                {
                                                                                    item.qty
                                                                                }
                                                                            </td>

                                                                            <td className="fw-semibold">
                                                                                Rp{" "}
                                                                                {Number(
                                                                                    item.total,
                                                                                ).toLocaleString(
                                                                                    "id-ID",
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                    ),
                                                                )
                                                            ) : (
                                                                <tr>
                                                                    <td
                                                                        colSpan="3"
                                                                        className="text-center text-muted py-4"
                                                                    >
                                                                        Tidak
                                                                        ada data
                                                                        uang
                                                                        fisik
                                                                    </td>
                                                                </tr>
                                                            )}
                                                        </tbody>

                                                        <tfoot>
                                                            <tr>
                                                                <th
                                                                    colSpan="2"
                                                                    className="text-end"
                                                                >
                                                                    Total Fisik
                                                                </th>

                                                                <th>
                                                                    Rp{" "}
                                                                    {getTotalFisik(
                                                                        selectedSession.uang_fisik,
                                                                    ).toLocaleString(
                                                                        "id-ID",
                                                                    )}
                                                                </th>
                                                            </tr>
                                                        </tfoot>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-backdrop fade show"></div>

                                {/* ================= STYLE ================= */}
                                <style>{`

                                    /* MODAL */
                                    .saas-modal-content{
                                        border-radius:18px;
                                        border:none;
                                        overflow:hidden;
                                    }

                                    .modal-body{
                                        padding:18px 26px 14px 26px !important;
                                    }

                                    /* HEADER */
                                    .saas-modal-header{
                                        padding:22px 26px;
                                        border-bottom:1px solid #f1f3f5;
                                        display:flex;
                                        align-items:center;
                                        justify-content:space-between;
                                        background:#fff;
                                    }

                                    /* ICON */
                                    .saas-icon-box{
                                        width:44px;
                                        height:44px;
                                        border-radius:14px;
                                        background:linear-gradient(135deg,#6366f1,#8b5cf6);
                                        display:flex;
                                        align-items:center;
                                        justify-content:center;
                                        color:#fff;
                                        font-size:18px;
                                    }

                                    /* TABLE STYLE */
                                    .saas-table thead th{
                                        font-size:13px;
                                        text-transform:uppercase;
                                        letter-spacing:.4px;
                                        color:#6b7280;
                                        border-bottom:1px solid #f1f3f5;
                                    }

                                    .saas-table td,
                                    .saas-table th{
                                        padding:10px 12px !important;
                                        vertical-align:middle;
                                    }

                                    .saas-table tbody tr{
                                        transition:.15s ease;
                                    }

                                    .saas-table tbody tr:hover{
                                        background:#fafafa;
                                    }

                                    /* BARCODE CARD */
                                    .barcode-card{
                                        background:#fff;
                                        border:1px solid #f1f3f5;
                                        border-radius:12px;
                                        padding:8px 10px;
                                        display:inline-block;
                                    }

                                    .table{
                                        margin-bottom:0 !important;
                                    }

                                    /* BUTTON */
                                    .saas-btn-outline{
                                        border:1px solid #e5e7eb;
                                        border-radius:10px;
                                        background:#fff;
                                        transition:.2s;
                                    }

                                    .saas-btn-outline:hover{
                                        background:#f9fafb;
                                    }

                                    /* FOOTER */
                                    .saas-modal-footer{
                                        padding:16px 26px;
                                        border-top:1px solid #f1f3f5;
                                        display:flex;
                                        justify-content:flex-end;
                                        background:#fff;
                                    }

                                    `}</style>
                            </>
                        )}
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
