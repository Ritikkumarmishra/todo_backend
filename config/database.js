const mongoose = require('mongoose');

require("dotenv").config(); // use to load all env variables in process object..

const dbConnect = () =>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true,
    })
    .then(() => console.log("DB ka connection is sucessful"))
    .catch((error) => {
        console.log("Issue in DB Connection");
        console.error(error.message);
        // iska matlab kya haii..
        process.exit(1);

    });

    }

    module.exports = dbConnect;

    // this file responsible for connecting your application and database.