import { useQuery } from '@tanstack/react-query';
import apiClient from '../../lib/axios';

export const useAccounts = () => {
  return useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      // Mock data for MVP if backend isn't ready
      try {
        const { data } = await apiClient.get('/accounts');
        return data;
      } catch (e) {
        // Fallback for UI testing
        return [{ id: '1', type: 'SAVINGS', currency: 'USD', balance: '12500.00' }];
      }
    },
  });
};