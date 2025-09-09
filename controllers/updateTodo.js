// import the model
const Todo = require("../models/Todo");

// define route Handler

exports.updateTodo = async (req,res) => {
    try{
        const {id} = req.params; // used to find the id
        const {title,description} = req.body; // to extract title and description from request body...

        const todo = await Todo.findByIdAndUpdate(
            {_id:id},
            {title,description,updatedAt:Date.now()},
        )

        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} data updated successfully`,
        })

    }
    catch(err){
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:'server error',
        });
    }
}