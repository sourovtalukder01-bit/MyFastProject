import express from "express"
import cors from "cors"
import helmet from "helmet"
import compression from "compression"
import cookieParser from "cookie-parser"
import rateLimit from "express-rate-limit"


import { generalLimiter,authLimiter } from "./src/middlewares/rateLimiter"

import { logger,httpLogger } from "./src/config/logger"

const app  = express();

app.use(cors({
    origin:ENV.CLIENT_URL,
    credentials:true,
    methods:["GET","PUT","POST","DELETE","PATCH"]
}))

app.use(helmet())

app.use(express.json({
    limit:"5mb"
}));


app.use(express.urlencoded({
    extended:true,
    limit:"5mb"
}));

app.use(httpLogger);

app.use('/api',generalLimiter);
app.use("/api/v1/auth",authLimiter);


app.use(cookieParser());

app.use(compression());



app.get("/api/v1/health",(req,res)=>{

    res.status(200).json({
        success:true,
        massage:"server is healthy"
    })
})


