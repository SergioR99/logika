import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";

import { useAuthContext } from "../context/AuthContext";

interface LoginForm {
  username: string;
  password: string;
}

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuthContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    try {
      setLoading(true);
      setError("");
      const res = await api.post( "https://dev.apinetbo.bekindnetwork.com/api/Authentication/Login", data );
      login(res.data);
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Nombre de usuario o contraseña incorrecta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-[url('/Background.png')] bg-stone-50 bg-cover bg-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-lg p-12 shadow rounded-xl space-y-4 bg-stone-50 shadow-stone-400"
      >
        <img src="/Logo Be Kind Network.png" alt="Be Kind Network" className="m-auto" />
        <h1 className="text-2xl font-medium text-stone-900 text-center mb-8 mt-8">¡Empieza a conectar tu comunidad ante buenas acciones!</h1>
        <fieldset className="text-left text-sm text-stone-900">
          <label>Correo electrónico*</label>
          <div className="relative">
            <span className="absolute top-3 left-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </span>
            <input
              {...register("username", {
                required: "Email requerido",
                pattern: { value: /^\S+@\S+$/i, message: "Email inválido" },
              })}
              className="w-full p-2 rounded border-stone-400 border-2 pl-10"
              placeholder="Ingresar su correo"
            />
          </div>
          {errors.username && (
            <p className="text-red-500">{errors.username.message}</p>
          )}
        </fieldset>

        <fieldset className="text-left text-sm text-stone-900">
          <label>Contraseña*</label>
          <div className="relative">
            <span className="absolute top-3 left-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            </span>
            <input
              type="password"
              {...register("password", { required: "Contraseña requerida" })}
              className="w-full p-2 rounded border-stone-400 border-2 pl-10"
              placeholder="Ingresa tu contraseña"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
          {error && <p className="text-red-600">{error}</p>}
        </fieldset>

        <fieldset>
          <button className="underline w-full text-[#1E1B4D] hover:cursor-pointer hover:bg-purple-100 rounded p-2">Recuperar contraseña</button>
        </fieldset>

        <button
          disabled={loading}
          className="bg-[#1E1B4D] w-3xs text-white p-2 rounded mt-6 hover:cursor-pointer hover:shadow-2xl"
        >
          {loading ? "Cargando..." : "Ingresar"}
        </button>
      </form>
    </div>
  );
}
