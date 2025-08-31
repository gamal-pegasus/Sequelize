import { Router } from "express";
import * as userService from './service/user.service.js'

const userController=Router();

userController.post('/signup',userService.signupService);
userController.put('/update/:id',userService.updateService);
userController.get('/by-email',userService.gatByService);
userController.get('/by-iduser',userService.gatByService);


export default userController;