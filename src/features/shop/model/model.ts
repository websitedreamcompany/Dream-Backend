import mongoose from "mongoose";


const  ShopModelSchemal = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    images: {type: [],},
    category: {type: String, required: true},
    createdAt: {type: Date, default: Date.now}
})

const ShopModel = mongoose.model('shop',ShopModelSchemal)

export default ShopModel