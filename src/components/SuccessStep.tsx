import { useNavigate } from "react-router-dom";

export default function SuccessStep() {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <div className="mb-6">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
          <svg
            className="h-6 w-6 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-gray-900">
          Registration Complete!
        </h2>
        <p className="mt-2 text-gray-600">
          Your account has been created successfully. You can now log in to
          access your dashboard.
        </p>
      </div>

      <button
        onClick={() => navigate("/login")}
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
      >
        Go to Login
      </button>
    </div>
  );
}
