import {config} from 'dotenv'

config({path: `.env.${process.env.NODE_ENV || 'development'}.local`})

export const {
    PORT,
    MONGODB_URL,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    PAYSTACK_SECRET_KEY,
    EMAIL_HOST,
    EMAIL_PORT,
    EMAIL_USER,
    EMAIL_PASS

}=process.env