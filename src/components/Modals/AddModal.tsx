import { useDispatch, useSelector } from "react-redux";
import { AdminAddForm } from "../Forms/AdminAddForm";
import { closeAdminAddModal } from "../../store/slices/slice";

export function AdminAddModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: any) => state.ui.isAdminAddOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
      <div className="bg-white w-full max-w-lg rounded-lg p-6 relative">
        <h2 className="text-xl font-semibold mb-4 text-[#1E1B4D]">Crear acción</h2>

        <AdminAddForm />

        <button
          onClick={() => dispatch(closeAdminAddModal())}
          className="absolute top-5 right-5 px-2 py-1 rounded cursor-pointer text-sm text-white bg-[#1E1B4D]"
        >
          x
        </button>
      </div>
    </div>
  );
}
