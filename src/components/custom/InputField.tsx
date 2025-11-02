import { Button } from "../ui/button"
import { Input } from "../ui/input"
import type { FormEvent } from "react"
import { addTodo } from "../../../redux/slices/todoSlice";
import { useDispatch } from "react-redux";
import { toast } from "sonner"

const InputField = () => {

  const dispatch = useDispatch();

  

  const addTodoData = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const todo = e.currentTarget.todo.value.trim();
    if(todo){

      const id = crypto.randomUUID();
      dispatch(addTodo({
        id,
        title: todo,
        completed: false,
      }))
      e.currentTarget.reset();
      toast.success("Todo added")
      return;
    }
    
    toast.error("Enter valid input");
    
  }
  return (
    <form onSubmit={addTodoData} className=" flex flex-1 gap-5 mt-32">
        <Input type="text" name="todo" placeholder="Enter the todo..."/>
        <Button>Add Todo</Button>
    </form>
  )
}

export default InputField