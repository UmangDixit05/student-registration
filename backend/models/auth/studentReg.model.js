



export const insertStudent = async (connection, studentsData) => {

    try {
        const { stud_name,applicationNo, hashedPassword } = studentsData;

        const q = 'INSERT INTO students(`stud_name`, `application_no`, `pass`) VALUES (?)';

        const values = [[
            stud_name, applicationNo, hashedPassword 
        ]];

        const [result] = await connection.query(q, values);

        console.log(result.insertId);

        return result.insertId;

    } catch (error) {
        throw error;
    };

};


export const findApplicationNo = async (connection, applicationNo) => {
    
    try {
        const q = 'SELECT * FROM students WHERE application_no = ?';
        const [rows] = await connection.query(q, [applicationNo]);
        return rows[0];
    } catch (error) {
        throw error;
    }

};

export const insertInStudentInfo = async (connection, studentInfo) => {
    try {
        const q = 'INSERT INTO stud_info(`id`, `gender`, `category`, `home`, `phone_no`, `hsc`, `ssc`) VALUES (?)';
        await connection.query(q, [studentInfo]);
    } catch (error) {
        throw error;
    }
};
