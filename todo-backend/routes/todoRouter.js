const express = require("express");
const todoItemsRouter = express.Router();

// Controllers
const todoItemsController = require("../controllers/todoItemsController");

todoItemsRouter.get("/", todoItemsController.getTodoItems);

todoItemsRouter.post("/", todoItemsController.createTodoItem);

todoItemsRouter.delete("/:id", todoItemsController.deleteTodoItem);

todoItemsRouter.put("/:id", todoItemsController.markCompleted);
todoItemsRouter.patch("/:id/toggle", todoItemsController.toggleCompleted);

module.exports = todoItemsRouter;
