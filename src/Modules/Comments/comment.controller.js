import { Router } from "express";
import * as service from "./service/comment.service.js"

const commentController=Router();

commentController.post('/addcomment',service.addService)
commentController.put('/updatedcomment/:commentId',service.updateService)
commentController.get('/details/:commentId',service.detailsService)
commentController.post('/searchAndCreate',service.searchAndCreate)
commentController.post('/searchByWord',service.searchByWord)
commentController.get('/newest/:postId',service.latestComments)
export default commentController;