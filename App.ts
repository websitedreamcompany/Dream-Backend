import express, { json } from 'express';
import cors from 'cors'
import { errorHandler } from './src/middleware/errorHandlerMiddleware';
import { connectDB } from './src/config/database/databaseConfig';
import mainRouter from './src/routes/generalRouter';

const PORT = process.env.PORT || 3070;

const app = express();


app.use(cors())

app.use(express.json({limit:'20mb'}))
app.use(express.urlencoded({extended:true,limit:'20mb'}))


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use(errorHandler)

app.use('/api/v1/',mainRouter)

 connectDB().then(()=>{

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
 }).catch((e)=>{
 console.log(e)
 process.exitCode = 1
 })
