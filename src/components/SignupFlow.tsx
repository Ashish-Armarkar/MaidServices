import { useState } from "react";
import EmailStep from "./EmailStep";
import OTPVerificationStep from "./OTPVerificationStep";
import SuccessStep from "./SuccessStep";

export default function SignupFlow() {
  const [step, setStep] = useState<"email" | "otp" | "success">("email");
  const [email, setEmail] = useState("");

  const handleEmailSubmitted = (submittedEmail: string) => {
    setEmail(submittedEmail);
    setStep("otp");
  };

  const handleSignupSuccess = () => {
    setStep("success");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {step === "email" && (
          <EmailStep onEmailSubmitted={handleEmailSubmitted} />
        )}
        {step === "otp" && (
          <OTPVerificationStep
            email={email}
            onSignupSuccess={handleSignupSuccess}
            onBack={() => setStep("email")}
          />
        )}
        {step === "success" && <SuccessStep />}
      </div>
    </div>
  );
}
