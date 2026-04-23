import { useForm } from "@inertiajs/react";

export default function Edit({ brand }) {
    const { data, setData, put, errors } = useForm({
        name: brand.name,
        description: brand.description,
    });

    const submit = (e) => {
        e.preventDefault();

        put(`/admin/brands/${brand.id}`);
    };

    return (
        <form onSubmit={submit}>
            <h1>Edit Brand</h1>

            <input
                type="text"
                value={data.name}
                onChange={(e) => setData("name", e.target.value)}
            />

            {errors.name && <div>{errors.name}</div>}

            <textarea
                value={data.description}
                onChange={(e) => setData("description", e.target.value)}
            />

            <button type="submit">Update</button>
        </form>
    );
}
