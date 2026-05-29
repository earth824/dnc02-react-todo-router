import { Link } from 'react-router';

// props ==> { id, title, completed }
export default function TodoItem({ id, title, completed }) {
  return (
    <li className="flex justify-between items-center border rounded-lg px-4 py-2.5">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          className="size-4 accent-green-300"
          checked={completed}
        />
        <span className={completed ? 'text-red-500 line-through' : undefined}>
          {title}
        </span>
      </div>
      <div className="space-x-2">
        <Link to={`/edit/${id}`} className="text-blue-400 hover:text-blue-700">
          Edit
        </Link>
        <button className="text-red-400 hover:text-red-700">Delete</button>
      </div>
    </li>
  );
}
