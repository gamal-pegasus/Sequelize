import Comment from "../../../DB/models/Comments.model.js"
import Post from "../../../DB/models/post.model.js";
import User from "../../../DB/models/user.model.js";
import { Op } from "sequelize";

//Add Comment
  export  const addService=async (req ,res)=>{
    try{
        const comments=req.body;
    const newComments = await Comment.bulkCreate(comments);
        res.status(201).json({ message: "Comments added successfully", data: newComments });
        

    }catch(err){
        return res.status(500).json({message:'INTERNAL SERVER ERORR',err})

    }

}
 //Updated Comment
export const updateService=async (req,res)=>{
    try{
        const{userId, content}=req.body;
    const {commentId}=req.params;
    console.log(commentId);
    let updatedComment=await Comment.findByPk(commentId)
    const user=await User.findByPk(userId,{
        attributes:{exclude:['password']}
    }) 
    console.log(updatedComment);
    if(!user)res.status(400).json({message:'User Id Not Found'})
    if(!updatedComment)res.status(400).json({message:'Comment Id Not Found'})
    if(user.id==updatedComment.fk_userId){
          updatedComment.content=content;
    await updatedComment.save()
    return res.status(200).json({message:'Comment updated Successfully'})
    }
    res.status(400).json({message:'You are not allowed to Updated this Comment'})
    }catch(err){
        return res.status(500).json({message:' INTERNAL SERVER ERORR'})

    }
}
//Details Comment
export const detailsService=async (req,res)=>{
    const {commentId}=req.params;
    const checkComment=await Comment.findByPk(commentId);
    if(!checkComment)res.status(400).json({message:'Comment Id Not Found'});
       const comment=await Comment.findByPk(commentId,{
        attributes:['content'],
        include:[
            {
                model:User,
                as:'user_data',
                attributes:['name','id']
            },
            {
                model:Post,
                as:'Post',
                attributes:['title','content']
            }
 
        ],
    });
    res.json(comment)
    
 
}
//search and create
export const searchAndCreate=async(req,res)=>{
  try{
      const {fk_postId,fk_userId,content}=req.body
      const user=await User.findByPk(fk_userId)
      const post=await Post.findByPk(fk_postId)
      if(!user)res.status(400).json({message:'user id not found'});
      if(!post)res.status(400).json({message:'post id not found'})
    const [comment ,created ]= await Comment.findOrCreate({
        where:{fk_postId,fk_userId,content},
       
       
    })
    if(created){
       return res.status(201).json({message:'create comment successfully',created})
    }else{
       return res.status(200).json({message:'Comment already exists',comment})
    }

  }catch(err){
    res.status(500).json({message:'INTERNAL SERVER ERORR',err})
  }


}
//search by word
export const searchByWord=async(req,res)=>{
try{
    const {word}=req.body;
if(!word)res.status(400).json({message:'Please send the word you want to search for '})
    const result=await Comment.findAndCountAll({
where:{
    content:{
         [Op.like]: `%${word}%`, 
    },

},
  attributes: ["id", "content", "createdAt"],
})
if(result.count===0){
    res.status(200).json({message:` is no comment in it ${word}`,count:result.count})
}else{
    return res.status(200).json({message:`Comment ${result.count} containing "${word}" was found.`,count:result.count,comments:result.rows})
}

}catch(err){
    res.status(500).json({message:'INTERNAL SERVER ERORR',err})

}

}

//Latest 3 comments
export const latestComments=async(req,res)=>{
    try{
        const {postId}=req.params;
    const post =await Post.findByPk(postId);
    if(!post)res.status(400).json({message:'Post Id Not Found',success:false})
    const comments=await Comment.findAll({
        where:{
            fk_postId:postId

        },
        order:[['createdAt','DESC']],
        limit:3,
        include:[
       
        {
            model:Post,
            as:'Post',
            attributes:['content','title'],
            include:[ {
          model: User,
          as: "user_data",
          attributes: ["id", "name"],
        }]
        },
        {
          model: User,
          as: "user_data",
          attributes: ["id", "name"],
        }

        ]
    })
    res.status(200).json({ success: true, message: "Fetched latest 3 comments", data: comments, });

    }catch(err){
        res.status(500).json({message:'INTERNAL SERVER ERORR'})

    }


}
