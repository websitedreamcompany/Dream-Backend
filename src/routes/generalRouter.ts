import express from 'express';
import newUserRouter from '../features/auth/routes/newUserRoutes';

const mainRouter = express.Router();

mainRouter.get('/health', (req, res) => {
    res.status(200).json({
        title:"Health Check",
        status:200,
        successful:true,
        message:"Server is healthy and running."
    })
})

mainRouter.use(newUserRouter)
export default mainRouter;