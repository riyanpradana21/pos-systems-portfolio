"use client";

import React from "react";
import { useForm, Head } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Edit({ company }) {
    const { data, setData, put } = useForm(company);

    const submit = (e) => {
        e.preventDefault();

        put(`/admin/companies/${company.id}`);
    };

    return (
        <>
            <Head title="Edit Company" />

            <AdminLayout>
                <form onSubmit={submit}>
                    <input
                        value={data.code}
                        onChange={(e) => setData("code", e.target.value)}
                    />

                    <input
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                    />

                    <textarea
                        value={data.address}
                        onChange={(e) => setData("address", e.target.value)}
                    />

                    <input
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                    />

                    <button>Update</button>
                </form>
            </AdminLayout>
        </>
    );
}
