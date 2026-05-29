import TodoItem from './TodoItem';
import { useTodos } from '../hooks/useTodo';

export default function TodoList() {
  const { data: todos, isLoading, isError } = useTodos();

  if (isLoading)
    return <p className="text-center text-green-400">Loading ...</p>;

  if (isError)
    return <p className="text-center text-red-400">Something went wrong</p>;

  if (todos.length === 0) return <p className="text-center">No todos found</p>;

  return (
    <ul className="space-y-3">
      {todos.map((t) => (
        <TodoItem key={t.id} {...t} />
      ))}
    </ul>
  );
}
