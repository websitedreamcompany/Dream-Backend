import express from 'express';
import newUserRouter from '../features/auth/routes/newUserRoutes';
import ShopRouter from '../features/shop/routes/router';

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
mainRouter.use('/shop',ShopRouter)
export default mainRouter;