import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store/useAuthStore';
import { useToast } from '../../components/ui/ToastProvider';

// Mock Data Type
interface UserProfile {
  name: string;
  email: string;
  phone: string;
  notifications: boolean;
}

// 1. Fetch Hook
export const useUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: async (): Promise<UserProfile> => {
      // Simulate API delay
      await new Promise(r => setTimeout(r, 800));
      return {
        name: "Jane Doe",
        email: "jane@finvault.com",
        phone: "+1 (555) 012-3456",
        notifications: true,
      };
    },
    staleTime: Infinity, // Keep data fresh for this demo
  });
};

// 2. Mutation Hook (Optimistic Update)
export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    // The actual API call
    mutationFn: async (newData: UserProfile) => {
      await new Promise(r => setTimeout(r, 1500)); // Simulate slow network
      // randomly fail 10% of the time to test rollback
      if (Math.random() < 0.1) throw new Error("Network glitch"); 
      return newData;
    },

    // A. Optimistic Update (Happens immediately)
    onMutate: async (newData) => {
      // 1. Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['user'] });

      // 2. Snapshot the previous value
      const previousUser = queryClient.getQueryData(['user']);

      // 3. Optimistically update to the new value
      queryClient.setQueryData(['user'], newData);

      return { previousUser };
    },

    // B. Error Handling (Rollback)
    onError: (err, newData, context) => {
      addToast("Failed to save changes. Rolling back...", "error");
      if (context?.previousUser) {
        queryClient.setQueryData(['user'], context.previousUser);
      }
    },

    // C. Success / Settle
    onSuccess: () => {
      addToast("Profile updated successfully!", "success");
    },
    onSettled: () => {
      // Always refetch after error or success to ensure sync
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};