import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../../config/config.js';
import { findApplicationNo } from '../../models/auth/studentReg.model.js';
import { pool } from '../../config/db.js';

export const studentLogin = async (req, res) => {
    try {
        
        const {application_no, pass} = req.body;

        const user = await findApplicationNo(pool, application_no);

        if(!user) {
            return res.json({  message:"This application number does not exist" });
        };

        const match = await bcrypt.compare( pass, user.pass );

        if(!match){
            return res.json({ message:"Invalid username or password" });
        }


        const token = jwt.sign(
            { application_no: user.application_no, id: user.id, role: "student" },
            config.jwt_secret,
            { expiresIn: '1h'}
        );

        res.json({
            message: "Login Successful",
            token
        });


    } catch (error) {
        console.log("Internal Server Error", error);
        return res.json({ message: "Internal Server Error"});
    }
}