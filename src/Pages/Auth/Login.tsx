import { useForm, FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../apis/authApi";
import toast from "react-hot-toast";
import InputField from "../../Form/Component/InputField";

type LoginFormType = {
  email: string;
  password: string;
};

export default function Login() {
  const navigate = useNavigate();

  const methods = useForm<LoginFormType>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: LoginFormType) => {
    const toastId = toast.loading("Logging in...");

    try {
      const response = await loginUser(data);

      localStorage.setItem("token", response.token);

      toast.success("Login successful!", { id: toastId });

      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Login failed", {
        id: toastId,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white p-6 rounded-lg shadow-md">
          {/* 🔹 Header */}
          <div className="text-center mb-6">
            <img
              alt="Logo"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              className="mx-auto h-10"
            />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              Sign in to your account
            </h2>
          </div>

          {/* 🔹 Form */}
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <InputField
                name="email"
                label="Email"
                type="email"
                placeholder="your@email.com"
                rules={{
                  required: "Email is required",
                }}
              />

              <InputField
                name="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                rules={{
                  required: "Password is required",
                }}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </FormProvider>

          {/* 🔹 Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="text-indigo-600 hover:text-indigo-500 font-medium"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
