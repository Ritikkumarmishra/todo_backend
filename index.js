const express = require('express');
const app = express();

// load config from env file
require("dotenv").config();  // use to load all env variables in process object.. 
const PORT = process.env.PORT || 4000;

// middleware to parse json request body
app.use(express.json());

// import routes for TODO API
const todoRoutes = require("./routes/todos");

// mount the Todo Api routes
app.use("/api/v1",todoRoutes);


// start Server
app.listen(PORT, () => {
    console.log(`server started successfullly at ${PORT}`);
})

// connect to the database
const dbConnect = require("./config/database");
dbConnect();

// default Route

app.get("/", (req,res) => {
    res.send(`<h1>This is Homepage babyyy</h1>`);
})