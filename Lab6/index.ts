import mongoose from "mongoose";
import TodosDao from "./dao";
export default function Lab6(app) {
  const dao = TodosDao();
  app.get("/lab6/status", (req, res) => {
    const mongo = mongoose.connection.readyState === 1;
    if (!process.env.DATABASE_CONNECTION_STRING) {
      res.json({
        mongo,
        database: "not configured",
        note: "DATABASE_CONNECTION_STRING is not set.",
      });
      return;
    }
    res.json({ mongo, database: mongoose.connection.name });
  });
  const findAllTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed === "true") {
      const todos = await dao.findCompletedTodos();
      res.json(todos);
      return;
    }
    const todos = await dao.findAllTodos();
    res.json(todos);
  };
  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const status = await dao.updateTodo(req.params.todoId, req.body);
    res.send(status);
  };
  const deleteTodo = async (req, res) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.send(status);
  };
  app.get("/lab6/todos", findAllTodos);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}