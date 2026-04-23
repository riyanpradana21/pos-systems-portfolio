import { useForm } from "@inertiajs/react";

export default function Form({ data, setData, errors, categories }) {
    return (
        <div className="space-y-4">
            {/* kode */}
            <input
                type="text"
                placeholder="Kode lokasi"
                value={data.kode}
                onChange={(e) => setData("kode", e.target.value)}
            />

            {errors.kode && <div>{errors.kode}</div>}

            {/* nama */}

            <input
                type="text"
                placeholder="Nama lokasi"
                value={data.nama}
                onChange={(e) => setData("nama", e.target.value)}
            />

            {/* kategori */}

            <select
                value={data.category_id}
                onChange={(e) => setData("category_id", e.target.value)}
            >
                <option value="">Pilih kategori</option>

                {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                        {cat.name}
                    </option>
                ))}
            </select>

            {/* catatan */}

            <textarea
                placeholder="Catatan"
                value={data.catatan}
                onChange={(e) => setData("catatan", e.target.value)}
            />

            {/* checkbox produksi */}

            <label>
                <input
                    type="checkbox"
                    checked={data.is_production}
                    onChange={(e) => setData("is_production", e.target.checked)}
                />
                Gudang Produksi
            </label>

            {/* checkbox transfer */}

            <label>
                <input
                    type="checkbox"
                    checked={data.is_transfer}
                    onChange={(e) => setData("is_transfer", e.target.checked)}
                />
                Gudang Transfer
            </label>
        </div>
    );
}
