import { Link } from 'react-router';
import { useDeleteTodo, useUpdateTodo } from '../hooks/useTodo';

// props ==> { id, title, completed }
export default function TodoItem({ id, title, completed }) {
  const deleteTodo = useDeleteTodo();
  const updateTodo = useUpdateTodo();

  return (
    <li className="flex justify-between items-center border rounded-lg px-4 py-2.5">
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          className="size-4 accent-green-300"
          checked={completed}
          onChange={() => updateTodo.mutate({ id, completed: !completed })}
        />
        <span className={completed ? 'text-red-500 line-through' : undefined}>
          {title}
        </span>
      </label>
      <div className="space-x-2">
        <Link to={`/edit/${id}`} className="text-blue-400 hover:text-blue-700">
          Edit
        </Link>
        <button
          className="text-red-400 hover:text-red-700"
          disabled={deleteTodo.isPending}
          onClick={() => deleteTodo.mutate(id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
