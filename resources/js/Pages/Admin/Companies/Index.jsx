"use client";

import React from "react";
import { Link, Head } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Index({ companies }) {
    return (
        <>
            <Head title="Company List" />

            <AdminLayout>
                <div className="container-fluid py-4">
                    <div className="d-flex justify-content-between mb-4">
                        <h4>Data Company</h4>

                        <Link
                            href="/admin/companies/create"
                            className="btn btn-primary"
                        >
                            Tambah Company
                        </Link>
                    </div>

                    <div className="card">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Kode</th>
                                    <th>Nama</th>
                                    <th>Email</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {companies.map((company) => (
                                    <tr key={company.id}>
                                        <td>{company.code}</td>

                                        <td>{company.name}</td>

                                        <td>{company.email}</td>

                                        <td>
                                            <Link
                                                href={`/admin/companies/${company.id}/edit`}
                                                className="btn btn-warning btn-sm"
                                            >
                                                Edit
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
