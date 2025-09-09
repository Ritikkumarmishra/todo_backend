// import the model
const Todo = require("../models/Todo");

// define route Handler

exports.createTodo = async(req,res) => {
    try {
        // extract title and description from request body
        const {title,description} = req.body; // yha pe request ki body se data fetch kiya 
        // create a new Todo Obj and insert in DB
        const response = await Todo.create({title,description}); // yha pe request ki body me data insert kar diyaa
        // send a json response with a success flag
        res.status(200).json(
            {
                success:true,
                data:response,
                message:'Entry Created SuccessFully'
            }
        );
    }
    catch(err) {
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:"internal server error",
            message:err.message,
        })
    }
}
