import zod from 'zod'

export const CreateNewProductValidationSchema = zod.object({
    name:zod.string({
        
    }),
    description:zod.string({
       
    }),
    price:zod.number({


    }),
    image:zod.string({
    
    }),
    category:zod.string({
 
    })
})