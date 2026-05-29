import { api } from './client';

export async function getTodos() {
  const { data } = await api.get('/todos');
  return data;
}

export async function createTodo(newTodo) {
  const { data } = await api.post('/todos', newTodo);
  return data;
}
