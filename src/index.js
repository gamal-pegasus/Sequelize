import express from "express";
import{ dbConnection }from "./DB/db.connection.js";
import userController from "./Modules/Users/user.controller.js";
import postController from "./Modules/Posts/post.controller.js";
import commentController from "./Modules/Comments/comment.controller.js";

const app=express();
app.use(express.json());

app.use('/users',userController);
app.use ('/post',postController);
app.use('/comment',commentController);


dbConnection ();

app.use((req,res,next)=>{
    res.status(404).json({
        message:"Router not found"
    })
})

app.use((err,req,res,next)=>{
    console.log(err);
    res.status(500).json({
        message:"Something went wrong"})

})
    






const port=3000;
app.listen(port,()=>  console.log('Server running on port 3000')

);


