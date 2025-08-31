import { DataTypes, Model } from "sequelize";
import { sequelize_config } from "../db.connection.js";
import User from './user.model.js'

class Post extends Model{};


Post.init({
    title:{
        type:DataTypes.STRING

    },
    content:{
        type:DataTypes.TEXT

    },
    fk_userId:{
        type:DataTypes.INTEGER

    }
},{
    timestamps:true,
    paranoid:true,
    modelName:'post',
    sequelize:sequelize_config
});

export default Post;

Post.belongsTo(User,{
    foreignKey:{
        name:'fk_userId'
    },
    onUpdate:'CASCADE',
    onDelete:'CASCADE',
    as:'user_data'
});

User.hasMany(Post,{
foreignKey:{
    name:'fk_userId'
},
onDelete:'CASCADE',
onUpdate:'CASCADE',
as:'Posts'

});