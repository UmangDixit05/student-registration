import 'dotenv/config';

export const config = {
    port: process.env.APP_PORT,
    db: {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT
    },
    jwt_secret: process.env.JWT_SECRET 
};