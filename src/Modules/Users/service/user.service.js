import User from "../../../DB/models/user.model.js"

//ADD user 

export const signupService=async(req ,res)=>{
 try{
       const {email,password,role,name}=req.body; 
    console.log({email,password,role,name});
    const checkUser=await User.findOne({
        where:{email}
    })
   if (checkUser) {
      return res.status(400).json({ message: "Email already exists" });
    
   }
  const user = await User.create({email,password,role,name})
 
    return res.status(201).json({user,checkUser})

 }catch(err){
    return res.status(500).json({ message: "Internal server error" ,err});
 }
};

//Update User
export const updateService=async (req ,res)=>{
try{
    const {id}=req.params;
const {email,password,role,name}=req.body; 
const user=await User.findByPk(id,{
     attributes: { exclude: ['password'] }
});
if(!user){
return res.status(400).json({ message: " ID NOT FOUND" });

}
 if(email){
   const checkUser= await User.findOne({
        where:{email}
    })
    if (checkUser) {
      return res.status(400).json({ message: "Email already exists" });
    
   }
   user.email=email

 }
if(password)user.password=password
if(role)user.role=role
if(name)user.name=name    
await user.save({ validate: false });
res.status(201).json({ message: "User updated successfully (skip validation)", });

}catch(err){
    return res.status(500).json({ message: "Internal server error" ,err});

}

}

// Get User By Email Or user Id user
export const gatByService=async (req ,res)=>{
  try{
      const {email ,id_User}=req.query;
      let user=null;
//BY EMAIL
   if (email) {
    user =await User.findOne({
        where:{email}
    });
    if(!user){
return res.status(400).json({ message: " EMAIL NOT FOUND " });

};
    
   }
   //BY  USER ID
    else if (id_User) {
      user =await User.findOne({
        where:{id:id_User}
    });
    if(!user){
return res.status(400).json({ message: " Id User  NOT FOUND " });

};
    
   }
return res.status(200).json({message:user})
  }catch(err){
    return res.status(500).json({message:'INTERNAL SERVER ERROR'})

  }


}

