import SERVER_STATUS from "../../../util/interface/CODE";
import { ResponseBodyProps } from "../../../util/interface/ResponseBodyProps";
import TypedRequest from "../../../util/interface/TypedRequest";
import TypedResponse from "../../../util/interface/TypedResponse";
import CategoryModel from "../../categories/model/catModel";
import ShopModel from "../model/model";



 export const addProductToShop = async (req:TypedRequest<{title: string, description: string, price: number, image: string, category: string}>,res:TypedResponse<ResponseBodyProps>)=>{

    try {
     
          const user =  req.user

          if(!user){
            res.status(SERVER_STATUS.UNAUTHORIZED).json({
                title:"Authentication Message",
                status:SERVER_STATUS.UNAUTHORIZED,
                successful:false,
                message:"Unauthorized access. Please log in to continue."
            })
             return
          }

            if(user.account_type !== 'Seller'){
                res.status(SERVER_STATUS.Forbidden).json({
                    title:"Authorization Message",
                    status:SERVER_STATUS.Forbidden,
                    successful:false,
                    message:"Forbidden access. Only sellers can add products to the shop."
                })
                 return
            }

            const {title, description, price, image, category} = req.body

            if(!title || !description || !price || !image || !category){
                res.status(SERVER_STATUS.BAD_REQUEST).json({
                    title:"Validation Message",
                    status:SERVER_STATUS.BAD_REQUEST,
                    successful:false,
                    message:"All fields (title, description, price, image, category) are required to add a product."
                })
                 return
            }

            const isCategoryValid = await CategoryModel.findOne({title:category, cat_type:'shop'})

            if(!isCategoryValid){
                res.status(SERVER_STATUS.BAD_REQUEST).json({
                    title:"Validation Message",
                    status:SERVER_STATUS.BAD_REQUEST,
                    successful:false,
                    message:"Invalid category provided. Please select a valid category for the product."
                })
                 return
            }

            const newProduct = new ShopModel({
                name:title,
                description,
                price,
                images:[image],
                category
            })

             await newProduct.save()

            res.status(SERVER_STATUS.CREATED).json({
                title:"Product Creation Message",
                status:SERVER_STATUS.CREATED,
                successful:true,
                message:"Product added to the shop successfully.",
                data:newProduct
            })

        
    } catch (error) {
           res.status(SERVER_STATUS.INTERNAL_SERVER_ERROR).json({
                title:"Authentication Message",
                status:SERVER_STATUS.INTERNAL_SERVER_ERROR,
                successful:false,
                message:"An error occurred while processing your request.",
                error:error instanceof Error ? error.message : 'Unknown error'
            })
    }




}