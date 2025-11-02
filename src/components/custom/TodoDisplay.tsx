import TodoTile from "./TodoTile"
import type { Todo } from "@/Interfaces"
import { useSelector } from "react-redux";


const TodoDisplay = () => {

  const todos = useSelector((state: any) => state.todo.todos as Todo[])

  return (
    <div className="my-10">
      {
        todos.map((todo) => <TodoTile todo={todo} key={todo.id} />)
      }
    </div>
  )
}

export default TodoDisplay