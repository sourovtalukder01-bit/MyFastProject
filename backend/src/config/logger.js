import pino from "pino";
import pinoHttp from "pino-http";

import { env } from "./env.js";

const isProduction = env.NODE_ENV === "production";

const logger = pino(
  {
    level: env.LOG_LEVEL,

    base: {
      environment: env.NODE_ENV,
    },
    timestamp: pino.stdTimeFunctions.isoTime,

    redact: {
      paths: [
        "password",
        "*.password",
        "token",
        "*.token",
        "accessToken",
        "*.accessToken",
        "refreshToken",
        "*.refreshToken",
        "secret",
        "*.secret",
        "apiKey",
        "*.apiKey",
        "otp",
        "*.otp",
        "req.headers.authorization",
        "req.headers.cookie",
        "res.headers.set-cookie",
      ],
      censor: "[REDACTED]",
    },
    serializers: {
      err: pino.stdSerializers.err,
    },
  },

  !isProduction
    ? pino.transport({
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      })
    : undefined,
);



const httpLogger = pinoHttp({
    logger,

    customLogLevel(req,res,err){
        if(err || res.statusCode >= 500){
            return "error";
        }
        if(res.statusCode >= 400){
            return "warn"
        }

        return "info"
    },

    serializers:{
        req(req){
            return {
                method:req.method,
                url:req.url,
                removeAddress:req.removeAddress,
            }
        },

        res(res){
            return {
                statusCode:res.statusCode,
            }
        }
    }
});




export {logger,httpLogger};