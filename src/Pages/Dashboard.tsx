import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MasterLayout from "../Layout/MasterLayout";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("persist_data");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("persist_data");
    navigate("/login");
  };

  return (
    <MasterLayout>
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Welcome to Maid Services!
              </h2>
              <p className="text-gray-600">
                Your dashboard is under construction. This is where you'll
                manage bookings, services, and more.
              </p>
            </div>
          </div>
        </main>
      </div>
    </MasterLayout>
  );
}
