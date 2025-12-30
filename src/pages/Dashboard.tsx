import { useEffect, useState } from "react";
import api from "../api/axios";
import Header from "../components/Header";
import SlideBar from "../components/SlideBar";
import { formatDate } from "../utils/formatDate";
import { openAdminAddModal } from "../store/slices/slice";
import { useDispatch } from "react-redux";
import { AdminAddModal } from "../components/Modals/AddModal";

interface Users {
  id: string;
  name: string;
  description: string;
  icon: string;
  createdAt: string;
}

export default function Dashboard() {
  const [data, setData] = useState<Users[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const dispatch = useDispatch();

  const pageSize = 10;

  useEffect(() => {
    fetchData();
  }, [page]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get(
        `/api/v1/actions/admin-list?pageNumber=${page}&pageSize=${pageSize}`
      );
      // console.log(res);

      setData(res.data.data.data);
      setTotal(res.data.data.totalElements);
    } catch {
      setError("Error al cargar la información");
    } finally {
      setLoading(false);
    }
  };

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <>
      <div>
        <Header />
        <div className="flex justify-between bg-[#FFFFFF] items-start">
          <SlideBar />
          <div className="p-10 bg-stone-50 w-full min-h-[90vh] text-left">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-semibold text-stone-950 mb-6">
                Acciones
              </h1>
              <button
                onClick={() => dispatch(openAdminAddModal())}
                className="bg-[#1E1B4D] text-white px-4 py-2 rounded cursor-pointer hover:shadow"
              >
                Crear acción
              </button>
            </div>

            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Nombre
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Descripción
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                    Icono
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Creado
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 bg-white border-2 border-gray-200">
                {loading && (
                  <tr>
                    <td colSpan={4} className="text-center py-6 text-gray-500">
                      Cargando datos...
                    </td>
                  </tr>
                )}

                {!loading && error && (
                  <tr>
                    <td colSpan={4} className="text-center py-6 text-red-600">
                      {error}
                    </td>
                  </tr>
                )}

                {!loading && !error && data.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center py-6 text-gray-500">
                      No hay datos para mostrar
                    </td>
                  </tr>
                )}

                {!loading &&
                  !error &&
                  data.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        {item.name}
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-700 max-w-md">
                        <p className="line-clamp-2">{item.description}</p>
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.icon && (
                          <img
                            src={item.icon}
                            alt={item.name}
                            className="mx-auto h-6 w-6"
                          />
                        )}
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <div className="flex items-center justify-center bg-white border-2 border-gray-200 border-t-0 p-2">
              <span className="text-sm text-gray-600">
                Resultados {start} – {end} de {total}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  className="px-1 py-1 disabled:opacity-50 text-gray-600 hover:cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 19.5 8.25 12l7.5-7.5"
                    />
                  </svg>
                </button>

                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={end >= total}
                  className="px-1 py-1 disabled:opacity-50 text-gray-600 hover:cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m8.25 4.5 7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <AdminAddModal />
          </div>
        </div>
      </div>
    </>
  );
}
