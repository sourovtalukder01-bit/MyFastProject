import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce
  .number()
  .int()
  .min(1)
  .max(65535)
  .default(3000),

  NODE_ENV:z
  .enum(["development","production","test"])
  .default("development"),

  LOG_LEVEL:z
  .string()
  .trim()
  .default('debug')

});


const parseEnv = ()=>{
    const result = envSchema.safeParse(process.env);

    if(!result.success){
        console.error("Invalid environment configuration variables");
        console.error(result.error.format());
        process.exit(1);
    }

    return result.data;
}


export const env = Object.freeze(parseEnv());