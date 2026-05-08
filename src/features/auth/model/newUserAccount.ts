import mongoose from "mongoose";



const newUSerAccountSchema = new mongoose.Schema({
    email:{
        type:mongoose.SchemaTypes.String
    },
    password:{
        type:mongoose.SchemaTypes.String,

    },
    account_type:{
        type:mongoose.SchemaTypes.String,
        enum:['Buyer','Seller'],
        default:'Buyer'
    },
    sign_for_newsletter:{
        type:mongoose.SchemaTypes.Boolean,
        default:false
    },

    last_seen:{
    type:mongoose.Schema.Types.Date,
    default:Date.now()
   },
   isLoggedIn:{
      type:mongoose.Schema.Types.Boolean,
      default:false
   },
   lastLoggedInToken:{
      type:mongoose.Schema.Types.String,
      default:null,
      select:false
   }

},{timestamps:true})


const newUSerAccountModel = mongoose.model('users',newUSerAccountSchema)

export default newUSerAccountModel