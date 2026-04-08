import express from 'express';
import validateRequestBody from '../../../middleware/validateRequestBody';
import { CreateNewAccountValidationSchema, LoginAccountValidationSchema } from '../schema';
import { createNewUserAccount, loginUserAccount } from '../controller/newUserController';

const newUserRouter = express.Router();

newUserRouter.post('/create-new-account',validateRequestBody(CreateNewAccountValidationSchema),createNewUserAccount)

newUserRouter.post('/login',validateRequestBody(LoginAccountValidationSchema),loginUserAccount)


export default newUserRouter;