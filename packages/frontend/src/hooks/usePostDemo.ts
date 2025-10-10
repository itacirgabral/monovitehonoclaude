import { useMutation } from '@tanstack/react-query';
import { client } from '../lib/api';

export function usePostDemo() {
  return useMutation({
    mutationFn: async (inputFormPage: string) => {
      const response = await client.postdemo.$post({
        json: { inputFormPage },
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      return response.json();
    },
  });
}
