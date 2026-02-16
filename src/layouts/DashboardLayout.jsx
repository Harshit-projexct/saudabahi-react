import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"; 

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
   
      <header className="sticky top-0 bg-white shadow-md flex justify-between items-center px-6 py-4 z-50">
     
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Company Logo"
            className="w-12 h-12 rounded-full object-cover"
          />
          <span className="text-2xl font-bold text-indigo-600">Saudabahi</span>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition font-medium"
        >
          Logout
        </button>
      </header>

      <main className="p-6">
        {children}
      </main>
    </div>
  );
}
