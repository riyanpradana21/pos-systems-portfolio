"use client";

import React from "react";
import { useForm, Head } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Create() {
    const { data, setData, post } = useForm({
        code: "",
        name: "",
        address: "",
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post("/admin/companies");
    };

    return (
        <>
            <Head title="Tambah Company" />

            <AdminLayout>
                <form onSubmit={submit}>
                    <input
                        placeholder="Code"
                        onChange={(e) => setData("code", e.target.value)}
                    />

                    <input
                        placeholder="Name"
                        onChange={(e) => setData("name", e.target.value)}
                    />

                    <textarea
                        placeholder="Address"
                        onChange={(e) => setData("address", e.target.value)}
                    />

                    <input
                        placeholder="Email"
                        onChange={(e) => setData("email", e.target.value)}
                    />

                    <button>Simpan</button>
                </form>
            </AdminLayout>
        </>
    );
}
