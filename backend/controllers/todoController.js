import Todo from "../models/Todo.js";

// create todo
export const createTodo = async(req,res,next) =>{
    try{
        const todo = await Todo.create(req.body);
        res.status(201).json(todo);
    }catch(err){
        next(err)
    }
}
// read todos
export const getTodos = async (req,res,next) =>{
    try{
        const todos = await Todo.find().sort({createdAt: -1});
        res.json(todos);
    }
    catch(err){
        next(err);
    }
}
// Update todo
export const updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    next(error);
  }
};


// Delete 
export const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted" });
  } catch (error) {
    next(error);
  }
};