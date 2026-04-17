import { useMutation } from "@tanstack/react-query";
import { signupUser } from "../apis/authApi";

export const useSignup = () => {
  return useMutation({
    mutationFn: signupUser,
  });
};
