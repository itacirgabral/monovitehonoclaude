import { useQuery } from '@tanstack/react-query';
import { client } from '../lib/api';

export function useHello() {
  return useQuery({
    queryKey: ['hello'],
    queryFn: async () => {
      const response = await client.hello.$get();
      if (!response.ok) {
        throw new Error('Failed to fetch hello message');
      }
      return response.json();
    },
  });
}
