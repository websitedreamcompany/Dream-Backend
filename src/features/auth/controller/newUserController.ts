import { ResponseBodyProps } from "../../../util/interface/ResponseBodyProps"
import TypedRequest from "../../../util/interface/TypedRequest"
import TypedResponse from "../../../util/interface/TypedResponse"
import passwordHasher from "bcryptjs"
import newUSerAccountModel from "../model/newUserAccount"
import jwt from 'jsonwebtoken'
import SERVER_STATUS from "../../../util/interface/CODE"

export const  createNewUserAccount = async (req:TypedRequest<any>,res:TypedResponse<ResponseBodyProps>) =>{

    try{

        const {email,password, adsClassification, signup_for_newsletter} = req.body

        const isUserValid = await newUSerAccountModel.findOne({email}).select(['-password','+lastLoggedInToken'])
        console.log(isUserValid)

        if(isUserValid){
           res.status(SERVER_STATUS.BAD_REQUEST).json({
            title:"Create New User Account",
            status:SERVER_STATUS.BAD_REQUEST,
            successful:false,
            message:"Already created account.",
           
        })
            console.log('user already exist...')
  return
        }



         const salt = await passwordHasher.genSalt(10)
         const hashedPassword =  await passwordHasher.hash(password,salt)
   console.log('hashed password...',hashedPassword)
    const newUser = new newUSerAccountModel({
        email,
        password:hashedPassword,
        adsClassification,
        sign_for_newsletter:signup_for_newsletter
    })

    await newUser.save()


  const token = jwt.sign({email,id:newUser._id}, process.env.JWT_SECRET as string, {expiresIn:'20minutes'})
  
  await newUser.updateOne({lastLoggedInToken:token,isLoggedIn:true})

        res.status(200).json({
            title:"Create New User Account",
            status:200,
            successful:true,
            message:"New user account created successfully.",
            data:{newUser,token}
        })

    }catch(e:any){

        res.status(500).json({
            title:"Create New User Account",
            status:500,
            successful:false,
            message:"An error occurred while creating new user account.",
            error:e.message
        })

    }
}


export const loginUserAccount = async (req:TypedRequest<any>,res:TypedResponse<ResponseBodyProps>) =>{

    try{

        const {email,password} = req.body

        const isUserValid = await newUSerAccountModel.findOne({email}).select('+password +lastLoggedInToken')

        if(!isUserValid){
           res.status(SERVER_STATUS.BAD_REQUEST).json({
            title:"Login User Account",
            status:SERVER_STATUS.BAD_REQUEST,
            successful:false,
            message:"Invalid email or password.",
           
        })
            console.log('invalid email...')
  return
        }

        const isPasswordValid = await passwordHasher.compare(password,isUserValid.password!!)

        if(!isPasswordValid){
           res.status(SERVER_STATUS.BAD_REQUEST).json({
            title:"Login User Account",
            status:SERVER_STATUS.BAD_REQUEST,
            successful:false,
            message:"Invalid email or password.",
           
        })
            console.log('invalid password...')
  return
        }

  const token = jwt.sign({email,id:isUserValid._id}, process.env.JWT_SECRET as string, {expiresIn:'20minutes'})
  
  await isUserValid.updateOne({lastLoggedInToken:token,isLoggedIn:true})

        res.status(200).json({
            title:"Login User Account",
            status:200,
            successful:true,
            message:"User logged in successfully.",
            data:{user:isUserValid,token}
        })

    }catch(e:any){

        res.status(500).json({
            title:"Login User Account",
            status:500,
            successful:false,
            message:"An error occurred while logging in user account.",
            error:e.message
        })

    }
}