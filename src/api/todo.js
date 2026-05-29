import { api } from './client';

export async function getTodos() {
  const { data } = await api.get('/todos');
  return data;
}

export async function createTodo(newTodo) {
  const { data } = await api.post('/todos', newTodo);
  return data;
}

export async function deleteTodo(id) {
  await api.delete(`/todos/${id}`);
}

// { id, title?, completed? }
export async function updateTodo({ id, ...body }) {
  const { data } = await api.patch(`/todos/${id}`, body);
  return data;
}
