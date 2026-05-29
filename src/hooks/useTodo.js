import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTodo, getTodos } from '../api/todo';

export function useTodos() {
  return useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
    staleTime: 10000
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] })
  });
}
