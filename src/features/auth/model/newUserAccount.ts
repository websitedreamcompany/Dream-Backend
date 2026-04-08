import mongoose from "mongoose";



const newUSerAccountSchema = new mongoose.Schema({
    email:{
        type:mongoose.SchemaTypes.String
    },
    password:{
        type:mongoose.SchemaTypes.String,

    },
    adsClassification:{
        type:mongoose.SchemaTypes.String,
        enum:['Private','Commercial'],
        default:'Commercial'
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