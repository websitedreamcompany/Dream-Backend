import userAuthenticationMiddleware from "../../../middleware/userAuthenticationMiddleware"
import validateRequestBody from "../../../middleware/validateRequestBody"
import { addProductToShop } from "../controller/shopController"
import { CreateNewProductValidationSchema } from "../schema"

const ShopRouter = require('express').Router()



ShopRouter.put('/new',userAuthenticationMiddleware,validateRequestBody(CreateNewProductValidationSchema),addProductToShop)

export default ShopRouter