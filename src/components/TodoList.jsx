import TodoItem from './TodoItem';

export default function TodoList() {
  return (
    <ul className="space-y-3">
      <TodoItem id={1} title="Title 1" completed={true} />
      <TodoItem id={2} title="Title 2" completed={false} />
      <TodoItem id={3} title="Title 3" completed={true} />
    </ul>
  );
}
