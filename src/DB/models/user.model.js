import { DataTypes, Model } from "sequelize";
import { sequelize_config } from "../db.connection.js";

class User extends Model{}


User.init({
    name:{
        type:DataTypes.STRING(30),
        allowNull:false,
        validate:{
            len:[2,30],
             
            notEmpty:true,

        }
    },
    email:{
        type:DataTypes.STRING(50),
        allowNull:false,
        validate:{
            isEmail:true,
             
             notEmpty:true,
        }
    },
    password:{
        type:DataTypes.STRING,
         allowNull:false,
        
        set(value){
          try {
             const random = Math.random().toString(36).substring(5);
             this.setDataValue('password', `${value}_${random}`);
         } catch (err) {
             console.error("Password generation error:", err);
            throw err; 
}
        },
        validate:{
            len:[6,200],
            
            notEmpty:true,
        }
    },
    role:{
        type:DataTypes.ENUM("user", "admin"),
          allowNull:false,
        validate:{
          
            notEmpty:true,
        }

    }
},{
    sequelize:sequelize_config,
    timestamps:true,
    modelName:'user',
    indexes:[
        {
            name:'idx_email_unique',
            unique:true,
            fields:['email']
        }
    ],

});

export default  User;