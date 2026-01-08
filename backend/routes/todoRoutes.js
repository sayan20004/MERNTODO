import express from "express"

import { createTodo, getTodos, updateTodo } from "../controllers/todoController.js"

const router = express.Router();

router.post("/",createTodo);
router.get("/",getTodos);
router.put("/:id",updateTodo)

export default router;