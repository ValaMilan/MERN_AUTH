import express from 'express'
import {config} from 'dotenv'
import cors from 'cors'
import connection from './database/dbConnect.js'
import errorMiddleWare from './middlewares/error.js'
import router from './routes/userRouter.js'
import cookieParser from 'cookie-parser'


const app = express() 
config({path: './config.env'})

app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ['GET' , 'POST' , 'PUT' , 'DELETE'], 
    credentials: true,
}))

app.use(cookieParser()) 
app.use(express.json()) 


app.use('/api/v1/user' , router)

connection() ;

app.use(errorMiddleWare) ;

export default app;




