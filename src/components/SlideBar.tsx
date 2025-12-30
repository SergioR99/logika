import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const SlideBar = () => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };
  
  return (
    <div className="w-3xs bg-[#FFFFFF]">
      <img src="/Background-Dashboard.png" alt="" />

      <div className="min-h-[75vh]">
        <ul>
          <li className="px-6 py-4 text-left bg-[#EAFFFF] text-[#1E1B4D] flex items-center justify-start gap-4 border-l-4 boder-[#01BABB]">
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061A1.125 1.125 0 0 1 3 16.811Z"
                />
              </svg>
            </span>
            Acciones
          </li>
        </ul>
      </div>

      <button className="text-[#1E1B4D] flex justify-center items-center gap-4 p-6 hover:cursor-pointer" onClick={handleLogout}>
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
          </svg>
        </span>
        Cerrar sesión
      </button>
    </div>
  );
};

export default SlideBar;
