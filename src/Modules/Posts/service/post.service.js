import Comment from "../../../DB/models/Comments.model.js";
import Post from "../../../DB/models/post.model.js"
import User from "../../../DB/models/user.model.js"
import { sequelize_config } from "../../../DB/db.connection.js";



//Add post
export const addService=async (req , res)=>{
try{
        const {title,content,fk_userId}=req.body ;
    const user_Id=await User.findByPk(fk_userId)
    if (!user_Id) {
        
        return res.status(400).json({message:'User ID Not Found'})
    }
    else{
            const post=new Post({
        title,
        content,
        fk_userId

    }
);
 await post.save();

    res.status(201).json({ message: "post created successfully",  post});
    }

}catch(err){
    return res.status(500).json({message:'INTERANL SERVER ERORR'})
}
 

 
};

//Delete Post

export const deleteService=async (req,res)=>{

    try{
        const {user_Id}=req.body;
    const {post_id}=req.params;
    const user= await User.findByPk(user_Id,{
        attributes:{exclude:['password']

        }
    })
    const  post =await Post.findByPk(post_id)
    if (!user) res.status(400).json({message:'User Id Not found '})
    if (!post) res.status(400).json({message:'Post Id Not found '})
    if(post.fk_userId==user.id){
        await Post.destroy ({where:{id:post_id}})
        return res.status(200).json({message :'Post deleted successfully'})
    }else{
      return  res.status(400).json({message:'You are not allowed to delete this post'})
    }

    }catch(err){
        res.status(500).json({message:'INTERNAL SERVER ERORR' ,err})

    }
    

};

//Get all posts and comments posted by the user

export const getPostsDetails = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"], 
      include: [
    {
      model: User,
      as: 'user_data',
      attributes: ['id', 'name'],
      required: false 
    },
    {
      model: Comment,
      as: 'comments',
      attributes: ['id', 'content'],
      required: false, 
      include: [
        { model: User, as: 'user_data', attributes: ['id','name'], required: false }
      ]
    }
  ]
    });
    
    

    res.json({message:'SUCCESSEFULLY',posts});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

//get all posts and comment count
 export const  countService=async (req , res)=>{
   try{
     const posts =await Post.findAll({
              attributes: [
    'id',
    'title',
    [sequelize_config.fn('COUNT', sequelize_config.col('comments.fk_postId')), 'commentsCount']
  ],
  include: [
    {
      model: Comment,
      as: 'comments', 
      attributes: []   
    }
  ],
  group: ['Post.id', 'Post.title']
   
    })
  
    
    res.json({ posts})


   }catch(err){
    res.json({err})

   }

};