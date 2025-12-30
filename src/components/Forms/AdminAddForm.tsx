import { useState } from "react";
import { useDispatch } from "react-redux";
import { createAdminAction } from "../../api/actions.service";
import { closeAdminAddModal } from "../../store/slices/slice";

export function AdminAddForm() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    description: "",
    icon: null as File | null,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!form.name || !form.description) {
      return "Nombre y descripción son obligatorios";
    }
    return "";
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createAdminAction(form);

      setSuccess(true);

      setTimeout(() => {
        dispatch(closeAdminAddModal());
        window.location.reload();
      }, 1000);
    } catch (e) {
      setError("Error al crear la acción");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <input
        className="input border w-full rounded p-2 text-sm text-stone-950 border-gray-500"
        placeholder="Nombre"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <textarea
        className="input border w-full rounded p-2 text-sm text-stone-950 border-gray-500"
        placeholder="Descripción"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        type="file"
        className="input border w-full rounded p-2 text-sm text-stone-950 border-gray-500"
        onChange={(e) =>
          setForm({ ...form, icon: e.target.files?.[0] || null })
        }
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {success && (
        <p className="text-green-600 text-sm">Creado exitosamente</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-[#1E1B4D] text-white px-4 py-2 rounded "
      >
        {loading ? "Creando..." : "Crear"}
      </button>
    </div>
  );
}
