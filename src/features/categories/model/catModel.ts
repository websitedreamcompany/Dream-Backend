import mongoose from "mongoose";

const CategoryModelSchema =  new mongoose.Schema({
    cat_type:{
        type:String,
        enum:['shop','application','project'],
        required:[true,""]
    },
    main_group:{
        type:String,
    },
    title:{
        type:Array
    },
    brand:{
        type:String
    },
    other_details:{
        type:Object
    }
})

const CategoryModel = mongoose.model('categories',CategoryModelSchema)

export default CategoryModel