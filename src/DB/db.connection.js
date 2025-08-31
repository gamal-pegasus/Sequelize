import { Sequelize } from "sequelize";   


export const sequelize_config=new Sequelize('mysql://root:55665544@localhost/sql_sequelize');

 export const dbConnection=async ()=>{
try{
//   await sequelize_config.authenticate();
  await sequelize_config.sync({alter:true});
  console.log('DB CONNECTION SUCCESS');
  
}catch(err){
    console.log('DB CONNECTION FAIL',err);
    
}


 };