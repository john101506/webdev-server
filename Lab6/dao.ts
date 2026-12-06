import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findCompletedTodos = () => model.find({ completed: true });
  const findTodoById = (todoId) => model.findById(todoId);
  const updateTodo = (todoId, todo) =>
    model.updateOne({ _id: todoId }, { $set: todo });
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
  const createTodo = (todo) => {
    const newTodo = { ...todo, _id: uuidv4() };
    return model.create(newTodo);
  };
  return {
    createTodo, findAllTodos, findCompletedTodos,
    findTodoById, updateTodo, deleteTodo,
  };
}