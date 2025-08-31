import { Router } from "express";
import * as service from './service/post.service.js'

const postController=Router();
postController.post('/addpost',service.addService);
postController.delete('/deleted/:post_id',service.deleteService)
postController.get('/getpostsandcomments',service.getPostsDetails)
postController.get('/countComments',service.countService)



export default postController;