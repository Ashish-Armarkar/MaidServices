import axiosInstance from "./axios";

export const signupUser = async (data: any) => {
  const res = await axiosInstance.post("/api/auth/signup", data);
  return res.data;
};

export const sendOTP = async (email: string) => {
  const res = await axiosInstance.post("/api/auth/send-otp", { email });
  return res.data;
};

export const verifyOTPAndSignup = async (data: any) => {
  const res = await axiosInstance.post("/api/auth/verify-otp-signup", data);
  return res.data;
};

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await axiosInstance.post("/api/auth/login", data);
  if (res.status === 200) {
    localStorage.setItem("persist_data", JSON.stringify(res.data.user));
  }
  return res.data;
};
