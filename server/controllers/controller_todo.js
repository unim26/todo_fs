


//method to create todos
async function createTodo(req, res) {
    try {
        //extract data from body
        const { title } = req.body;

        //create
        await todoModel.create({
            title: title,
            user: req.user._id
        });

        res.status(200).json({ status: 200, message: "Todo created" });




    } catch (error) {
        console.log('ERROR:', + error);
        res.status(400).json({ status: 400, message: error });

    }
}

//method to get all todos
async function getAllTodos(req, res) {
    try {
        //get all todos
        const todos = await todoModel.find({ userId: req.user._id });
        res.status(200).json({ status: 200, message: "Todos fetched", data: todos });

    }
    catch (error) {
        console.log('ERROR:', + error);
        res.status(400).json({ status: 400, message: error });
    }

}

//method to update todo
async function updateTodoIsCompleted(req,res) {
    try {
        //extract data from body
        const {todoId} = req.body;

        //update
        await todoModel.findByIdAndUpdate(todoId,{
            isCompleted: true
        });

        res.status(200).json({status: 200, message: "Todo updated"});

        
    } catch (error) {
        console.log('ERROR:' + error);
        res.status(400).json({status: 400, message: error});
        
    }
}

//method to delete todo
async function deleteTodo(req,res) {
    try {
        //extract data from body
        const {todoId} = req.body;

        //delete
        await todoModel.findByIdAndDelete(todoId);

        res.status(200).json({status: 200, message: "Todo deleted"});

        
    } catch (error) {
        console.log('ERROR: ' + error);
        res.status(400).json({status: 400, message: error});
        
    }
}

export default {
    createTodo,
    getAllTodos,
    updateTodoIsCompleted,
    deleteTodo

}