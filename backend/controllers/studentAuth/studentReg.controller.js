import bcrypt  from "bcryptjs";
import { pool } from "../../config/db.js"
import { insertStudent, findApplicationNo, insertInStudentInfo } from "../../models/auth/studentReg.model.js";

export const studentReg = async (req, res) => {

    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const { stud_name, gender, category, home, phone_no, hsc, ssc, pass } = req.body;

        let applicationNo;
        let exists = true;
        
        while(exists) {
            const randomPart = Math.floor(10000000 + Math.random() * 90000000);
            applicationNo = `2025ENG${randomPart}`;

            const existsResult = await findApplicationNo(connection, applicationNo);

            exists = !!existsResult;
        }
        const hashedPassword = await bcrypt.hash( pass, 10 );

        const homeBool = home === '1'

        const studentsData = {
            stud_name, applicationNo, hashedPassword
        };

        const id = await insertStudent(connection, studentsData);

        const studentInfo = [id, gender, category, homeBool, phone_no, hsc, ssc];

        await insertInStudentInfo(connection, studentInfo);

        res.json({
            message: `Student has been inserted your application no. is ${applicationNo}`
        });

        await connection.commit();
    
    } catch (error) {
        await connection.rollback();
        console.error("Student Registration Failed", error);
        return res.status(500).json({ message: "Internal Server Error "});
    } finally {
        connection.release();
    }

};


