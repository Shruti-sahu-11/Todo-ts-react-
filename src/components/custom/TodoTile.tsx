import { Checkbox } from "@/components/ui/checkbox";
import { Delete, Pencil } from "lucide-react";
import type { Todo } from "@/Interfaces";
import { deleteTodo, completeTodo, updateTodo } from "../../../redux/slices/todoSlice";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { useState } from "react";
import { Save } from "lucide-react";

const TodoTile = ({todo} : {todo: Todo}) => {

  const [editable, setEditable] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const dispatch = useDispatch();

  const markTodoAsComplete = ({ id }: { id: string }) =>  {
    if(todo.completed) return;
    dispatch(completeTodo(id))
    toast.success("Todo Completed")
  }
  const editTodo = ({id}: {id: string}) => {
    if(title.trim() !== ""){
      dispatch(updateTodo({
        id,
        title,
        completed: todo.completed
      }))
      setEditable(!editTodo);
      return;
    }
    toast.error("Todo cannot be empty");
  }

  return (
    <div className="flex border-b-2 justify-between items-center p-2">
        <div className="flex justify-center items-center gap-2">
        <Checkbox onClick={() => markTodoAsComplete({id: todo.id})} checked={todo.completed && true}/>
        <h3 className={`font-semibold capitalize ${todo.completed && "line-through"} ${editable && "font-light"} outline-none`} contentEditable={editable} 
        onInput={(e) => setTitle(e.currentTarget.innerText)}>
          {todo.title}</h3>
        </div>
        {
          !todo.completed && (editable ? <Save size={20} cursor="pointer" onClick={() => editTodo({id: todo.id})} />
          : 
          <div className="flex justify-center items-center gap-2">
            <Pencil size={20} cursor="pointer" onClick={() => setEditable(!editable)}/>
            <Delete size={20} cursor="pointer" onClick={() => dispatch(deleteTodo(todo.id))}/>
        </div>)
        } 
    </div>
  )
}

export default TodoTile