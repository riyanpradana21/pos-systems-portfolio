import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import Pagination from "@/Components/Pagination";

export default function Index({ logs, filters = {} }) {
    const [search, setSearch] = useState(filters.search || "");
    const [startDate, setStartDate] = useState(filters.start_date || "");
    const [endDate, setEndDate] = useState(filters.end_date || "");

    /*
    ==========================
    AUTO SEARCH (DEBOUNCE)
    ==========================
    */

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (search !== undefined) {
                router.get(
                    "/admin/system-logs",
                    { search },
                    {
                        preserveState: true,
                        replace: true,
                    },
                );
            }
        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [search]);

    /*
    ==========================
    DATE FILTER ONLY
    ==========================
    */

    const handleDateFilter = () => {
        router.get(
            "/admin/system-logs",
            {
                start_date: startDate,
                end_date: endDate,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    /*
    ==========================
    FULL BROWSER REFRESH
    ==========================
    */

    const handleRefresh = () => {
        window.location.href = "/admin/system-logs";
    };

    /*
    ==========================
    FORMAT DATE
    ==========================
    */

    const formatDateTime = (dateString) => {
        const d = new Date(dateString);

        return d.toLocaleString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });
    };

    /*
    ==========================
    SOFT BADGE STYLE
    ==========================
    */

    const actionBadge = (action) => {
        const base = "px-3 py-1 rounded-pill small fw-semibold border";

        switch (action) {
            case "CREATE":
                return `${base} text-success border-success bg-success-subtle`;

            case "UPDATE":
                return `${base} text-warning border-warning bg-warning-subtle`;

            case "DELETE":
                return `${base} text-danger border-danger bg-danger-subtle`;

            case "LOGIN":
                return `${base} text-primary border-primary bg-primary-subtle`;

            case "LOGOUT":
                return `${base} text-secondary border-secondary bg-secondary-subtle`;

            default:
                return `${base} text-dark border-light bg-light`;
        }
    };

    return (
        <>
            <Head title="System Logs - EasyPOS" />

            <AdminLayout>
                {/* HEADER CARD */}

                <div
                    className="shadow-sm mb-4"
                    style={{
                        background: "#fff",
                        borderRadius: "18px",
                        padding: "24px",
                        border: "1px solid #f1f3f5",
                    }}
                >
                    {/* TITLE */}

                    <div className="d-flex align-items-center gap-3 mb-4">
                        <div
                            style={{
                                width: "46px",
                                height: "46px",
                                borderRadius: "14px",
                                background:
                                    "linear-gradient(135deg,#6366f1,#06b6d4)",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <i className="bi bi-clock-history text-white"></i>
                        </div>

                        <div>
                            <h5 className="fw-semibold mb-1">System Logs</h5>

                            <small className="text-muted">
                                Monitoring aktivitas penting pengguna sistem
                            </small>
                        </div>
                    </div>

                    {/* FILTER AREA */}

                    <div className="d-flex flex-wrap align-items-center gap-3">
                        {/* SEARCH */}

                        <input
                            type="text"
                            placeholder="Search logs otomatis..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="form-control"
                            style={{ maxWidth: 260 }}
                        />

                        {/* START DATE */}

                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="form-control"
                            style={{ maxWidth: 180 }}
                        />

                        {/* END DATE */}

                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="form-control"
                            style={{ maxWidth: 180 }}
                        />

                        {/* FILTER BUTTON */}

                        <button
                            onClick={handleDateFilter}
                            className="btn text-white"
                            style={{
                                background:
                                    "linear-gradient(135deg,#6366f1,#06b6d4)",
                                border: "none",
                            }}
                        >
                            Filter Tanggal
                        </button>

                        {/* REFRESH BUTTON */}

                        <button
                            onClick={handleRefresh}
                            className="btn text-white"
                            style={{
                                background:
                                    "linear-gradient(135deg,#22c55e,#4ade80)",
                                border: "none",
                            }}
                        >
                            Refresh Logs
                        </button>
                    </div>
                </div>

                {/* TABLE */}

                <div className="card border-0 shadow-sm">
                    <div className="table-responsive">
                        <table
                            className="table align-middle mb-0"
                            style={{ fontSize: "14px" }}
                        >
                            <thead
                                style={{
                                    background: "#f9fafb",
                                    fontWeight: 600,
                                    color: "#6b7280",
                                }}
                            >
                                <tr>
                                    <th style={{ width: 60 }}>#</th>
                                    <th>Time</th>
                                    <th>User</th>
                                    <th>Action</th>
                                    <th>Module</th>
                                    <th>IP Address</th>
                                    <th>Description</th>
                                </tr>
                            </thead>

                            <tbody>
                                {logs.data.length ? (
                                    logs.data.map((log, index) => (
                                        <tr
                                            key={log.id}
                                            style={{
                                                transition: "0.15s ease",
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.currentTarget.style.background =
                                                    "#f8fafc")
                                            }
                                            onMouseLeave={(e) =>
                                                (e.currentTarget.style.background =
                                                    "transparent")
                                            }
                                        >
                                            <td className="text-muted">
                                                {index +
                                                    1 +
                                                    (logs.current_page - 1) *
                                                        logs.per_page}
                                            </td>

                                            <td>
                                                <span className="text-muted">
                                                    {formatDateTime(
                                                        log.created_at,
                                                    )}
                                                </span>
                                            </td>

                                            <td className="fw-semibold">
                                                {log.user?.name ?? "-"}
                                            </td>

                                            <td>
                                                <span
                                                    className={actionBadge(
                                                        log.action,
                                                    )}
                                                >
                                                    {log.action}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="text-muted">
                                                    {log.module}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="text-muted small">
                                                    {log.device_trace}
                                                </span>
                                            </td>

                                            <td>{log.description}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-5 text-muted"
                                        >
                                            Tidak ada aktivitas ditemukan
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* PAGINATION */}

                    <div
                        className="px-4 py-3"
                        style={{
                            borderTop: "1px solid #f1f3f5",
                        }}
                    >
                        <Pagination links={logs.links} />
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
