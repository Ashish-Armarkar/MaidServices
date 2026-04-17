import { useState, useEffect } from "react";
import { verifyOTPAndSignup } from "../apis/authApi";
import toast from "react-hot-toast";
import InputField from "../Form/Component/InputField";
import UploadField from "../Form/Component/UploadField";
import { FormProvider, useForm } from "react-hook-form";
import SelectField from "../Form/Component/SelectField";

interface OTPVerificationStepProps {
  email: string;
  onSignupSuccess: () => void;
  onBack: () => void;
}

export default function OTPVerificationStep({
  email,
  onSignupSuccess,
  onBack,
}: OTPVerificationStepProps) {
  const methods = useForm({
    defaultValues: {
      name: "",
      password: "",
      confirmPassword: "",
      address: "",
      images: [],
      otp: "",
    },
  });

  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleResendOTP = async () => {
    if (resendTimer > 0) return;

    setIsResending(true);
    try {
      await import("../apis/authApi").then(({ sendOTP }) => sendOTP(email));
      toast.success("OTP resent to your email");
      setResendTimer(30);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  const onSubmit = async (data: any) => {
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    if (!data.images || data.images.length === 0) {
      toast.error("Please upload address proof");
      return;
    }

    setIsLoading(true);
    const toastId = toast.loading("Verifying OTP and creating account...");

    try {
      await verifyOTPAndSignup({
        ...data,
        email,
        otp,
        name: data.name,
        password: data.password,
        confirmPassword: data.confirmPassword,
        address: data.address,
        images: data.images,
      });
      toast.success("Account created successfully 🎉", { id: toastId });
      onSignupSuccess();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Signup failed", {
        id: toastId,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (value: string) => {
    if (/^\d{0,6}$/.test(value)) {
      setOtp(value);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Verify Your Email
          </h2>
          <p className="text-gray-600 mt-2">
            Enter the 6-digit code sent to {email}
          </p>
        </div>

        <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OTP Code
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => handleOtpChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-center text-lg tracking-widest focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="000000"
              maxLength={6}
              required
            />
          </div>

          <button
            type="button"
            onClick={handleResendOTP}
            disabled={resendTimer > 0 || isResending}
            className="w-full text-indigo-600 hover:text-indigo-500 disabled:text-gray-400 text-sm"
          >
            {resendTimer > 0
              ? `Resend OTP in ${resendTimer}s`
              : isResending
                ? "Resending..."
                : "Resend OTP"}
          </button>

          <div className="border-t pt-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Complete Your Registration
            </h3>

            <SelectField
              name="role"
              label="Select Role"
              options={[
                { label: "Customer", value: "199" },
                { label: "Maid", value: "200" },
                { label: "Executive", value: "400" },
              ]}
              rules={{ required: "Role is required" }}
            />
            <InputField
              name="name"
              label="Full Name"
              rules={{ required: "Name is required" }}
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
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {isLoading ? "Creating..." : "Verify & Sign Up"}
            </button>
          </div>
        </form>
      </div>
    </FormProvider>
  );
}
