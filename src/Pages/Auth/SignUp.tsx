import { useForm, FormProvider } from "react-hook-form";
import InputField from "../../Form/Component/InputField";
import UploadField from "../../Form/Component/UploadField";
import toast from "react-hot-toast";
import { useSignup } from "../../Hooks/useSignup";

export default function Signup() {
  const methods = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      address: "",
      images: [],
    },
  });

  const { mutate, isPending } = useSignup();

  const onSubmit = (data: any) => {
    if (!data.images || data.images.length === 0) {
      toast.error("Please upload address proof");
      return;
    }

    // 🔥 Loading toast
    const toastId = toast.loading("Creating account...");

    mutate(data, {
      onSuccess: (res) => {
        toast.success("Account created successfully 🎉", {
          id: toastId,
        });

        methods.reset();
      },

      onError: (error: any) => {
        const message = error?.response?.data?.message || "Signup failed";

        toast.error(message, {
          id: toastId,
        });
      },
    });
  };

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center">
            <img
              alt="Logo"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              className="mx-auto h-10"
            />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              Create your account
            </h2>
          </div>

          {/* Form */}
          <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
            <form
              onSubmit={methods.handleSubmit(onSubmit)}
              className="grid gap-4"
            >
              <InputField
                name="name"
                label="Full Name"
                rules={{ required: "Name is required" }}
              />

              <InputField
                name="email"
                label="Email"
                type="email"
                rules={{ required: "Email is required" }}
              />

              <InputField
                name="password"
                label="Password"
                type="password"
                rules={{ required: "Password required" }}
              />

              <InputField
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                rules={{
                  validate: (value: string) =>
                    value === methods.getValues("password") ||
                    "Passwords do not match",
                }}
              />

              <InputField
                name="address"
                label="Address"
                rules={{ required: "Address required" }}
              />

              <UploadField
                label="Current Address Proof"
                name="images"
                required
                maxItems={1}
                fileTypeExcept={["image/png", "image/jpeg"]}
              />

              <button
                type="submit"
                disabled={isPending}
                className="bg-indigo-600 text-white py-2 rounded disabled:opacity-50"
              >
                {isPending ? "Creating..." : "Sign up"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </FormProvider>
  );
}
