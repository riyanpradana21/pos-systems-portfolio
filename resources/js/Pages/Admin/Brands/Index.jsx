import { Link, router } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import { Pencil, Trash2, Plus } from "lucide-react";

export default function Index({ brands }) {
    const deleteBrand = (id) => {
        if (confirm("Yakin hapus data brand ini?")) {
            router.delete(`/admin/brands/${id}`);
        }
    };

    return (
        <>
            <AdminLayout>
                <div className="p-6 space-y-6">
                    {/* HEADER */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Master Data Merek
                            </h1>

                            <p className="text-sm text-gray-500">
                                Kelola daftar merek produk untuk sistem POS
                            </p>
                        </div>

                        <Link
                            href="/admin/brands/create"
                            className="flex items-center gap-2 px-4 py-2 text-white bg-red-600 rounded-lg shadow hover:bg-red-700"
                        >
                            <Plus size={16} />
                            Tambah Brand
                        </Link>
                    </div>

                    {/* CARD TABLE */}
                    <div className="overflow-hidden bg-white border rounded-xl shadow-sm">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr className="text-sm text-gray-600">
                                    <th className="px-6 py-3 text-left">
                                        Nama Brand
                                    </th>

                                    <th className="px-6 py-3 text-left">
                                        Deskripsi
                                    </th>

                                    <th className="px-6 py-3 text-center w-32">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {brands.length > 0 ? (
                                    brands.map((brand) => (
                                        <tr
                                            key={brand.id}
                                            className="border-b hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 font-medium">
                                                {brand.name}
                                            </td>

                                            <td className="px-6 py-4 text-gray-500">
                                                {brand.description ?? "-"}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-center gap-2">
                                                    <Link
                                                        href={`/admin/brands/${brand.id}/edit`}
                                                        className="p-2 text-indigo-600 rounded-lg hover:bg-indigo-50"
                                                    >
                                                        <Pencil size={18} />
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            deleteBrand(
                                                                brand.id,
                                                            )
                                                        }
                                                        className="p-2 text-red-600 rounded-lg hover:bg-red-50"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="py-10 text-center text-gray-400"
                                        >
                                            Belum ada data brand tersedia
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
