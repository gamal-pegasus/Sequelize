import { DataTypes, Model } from "sequelize";
import { sequelize_config } from "../db.connection.js";
import User from "./user.model.js";
import Post from "./post.model.js";

class Comment extends Model{};


Comment.init({
    content:{
        type:DataTypes.TEXT,

    },
    fk_postId:{
        type:DataTypes.INTEGER

    },
    fk_userId:{
        type:DataTypes.INTEGER
    }
},{
    modelName:'Comments',
    timestamps:true,
    sequelize:sequelize_config,

 
})

export default Comment;

Comment.belongsTo(User,{
    foreignKey:{
        name:'fk_userId'
    },
    onUpdate:'CASCADE',
    onDelete:'CASCADE',
    as:'user_data'
});

Comment.belongsTo(Post,{
foreignKey:{
    name:'fk_postId'
},
onDelete:'CASCADE',
onUpdate:'CASCADE',
as:'Post'

});

User.hasMany(Comment,{
        foreignKey:{
        name:'fk_userId'
    },
    onUpdate:'CASCADE',
    onDelete:'CASCADE',
    as:'commens'

})

Post.hasMany(Comment,{
    foreignKey:{
        name:'fk_postId'

    },
     onUpdate:'CASCADE',
    onDelete:'CASCADE',
    as:'comments'
})
