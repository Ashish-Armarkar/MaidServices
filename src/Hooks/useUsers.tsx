import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, createUser } from "../apis/userApi";

// ✅ GET users
export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 1000 * 60 * 5, // 5 min caching
  });
};

// ✅ CREATE user
export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: () => {
      // 🔥 auto refresh users
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
