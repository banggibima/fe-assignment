import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface User {
  id: number;
  name: string;
  email: string;
  company?: { name: string };
}

export const useUsers = (search: string) => {
  return useQuery<User[]>({
    queryKey: ["users", search],
    queryFn: async () => {
      const res = await api.get("/users");
      const users: User[] = res.data;
      if (search.trim()) {
        return users.filter((u) =>
          u.name.toLowerCase().includes(search.toLowerCase())
        );
      }
      return users;
    },
  });
};

export const useUserMutations = () => {
  const queryClient = useQueryClient();

  const addUser = useMutation({
    mutationFn: async (data: { name: string; email: string }) => {
      const res = await api.post("/users", data);
      return { ...res.data, id: Math.floor(Math.random() * 10000) };
    },
    onSuccess: (newUser) => {
      queryClient.setQueryData<User[]>(["users", ""], (old = []) => [
        ...old,
        newUser,
      ]);
    },
  });

  const deleteUser = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/users/${id}`);
      return id;
    },
    onSuccess: (id) => {
      queryClient.setQueryData<User[]>(["users", ""], (old = []) =>
        old.filter((u) => u.id !== id)
      );
    },
  });

  return { addUser, deleteUser };
};
