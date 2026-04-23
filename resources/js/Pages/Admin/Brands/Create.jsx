import { useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, errors } = useForm({
        name: "",
        description: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post("/admin/brands");
    };

    return (
        <form onSubmit={submit}>
            <h1>Tambah Brand</h1>

            <input
                type="text"
                placeholder="Nama Brand"
                value={data.name}
                onChange={(e) => setData("name", e.target.value)}
            />

            {errors.name && <div>{errors.name}</div>}

            <textarea
                placeholder="Deskripsi"
                value={data.description}
                onChange={(e) => setData("description", e.target.value)}
            />

            <button type="submit">Simpan</button>
        </form>
    );
}
