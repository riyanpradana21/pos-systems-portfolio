import { useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useEffect } from "react";

export default function SubCategory() {
    const { category, subcategories } = usePage().props;

    const { data, setData, post } = useForm({
        parent_id: category.id,
        level_2: [],
    });

    /*
    ========================
    LOAD EXISTING DATA
    ========================
    */

    useEffect(() => {
        if (subcategories.length > 0) {
            setData(
                "level_2",
                subcategories.map((item) => ({
                    id: item.id,
                    name: item.name,
                    description: item.description ?? "",
                })),
            );
        }
    }, []);

    /*
    ========================
    ADD ROW
    ========================
    */

    const addRow = () => {
        setData("level_2", [...data.level_2, { name: "", description: "" }]);
    };

    /*
    ========================
    UPDATE FIELD
    ========================
    */

    const updateField = (index, field, value) => {
        const items = [...data.level_2];

        items[index][field] = value;

        setData("level_2", items);
    };

    /*
    ========================
    SUBMIT
    ========================
    */

    const submit = (e) => {
        e.preventDefault();

        post("/admin/categories/sub", {
            preserveScroll: true,
        });
    };

    /*
    ========================
    VIEW
    ========================
    */

    return (
        <AdminLayout>
            <div className="container-fluid">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1">Sub Kategori</h4>

                        <span className="text-muted">
                            Parent : {category.name}
                        </span>
                    </div>

                    <button
                        className="btn btn-outline-secondary"
                        onClick={() => window.history.back()}
                    >
                        ← Kembali
                    </button>
                </div>

                <form onSubmit={submit}>
                    {/* BUTTON ADD */}
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-body">
                            <button
                                type="button"
                                className="btn btn-outline-primary btn-sm"
                                onClick={addRow}
                            >
                                + Tambah Sub Category
                            </button>
                        </div>
                    </div>

                    {/* TABLE */}
                    {data.level_2.length > 0 && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header fw-bold">
                                Sub Category List
                            </div>

                            <div className="card-body">
                                <table className="table">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Nama</th>
                                            <th>Deskripsi</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {data.level_2.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <input
                                                        className="form-control"
                                                        value={item.name}
                                                        onChange={(e) =>
                                                            updateField(
                                                                index,
                                                                "name",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </td>

                                                <td>
                                                    <input
                                                        className="form-control"
                                                        value={item.description}
                                                        onChange={(e) =>
                                                            updateField(
                                                                index,
                                                                "description",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* FOOTER */}
                    <div className="d-flex justify-content-end">
                        <button className="btn btn-primary">Simpan</button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
