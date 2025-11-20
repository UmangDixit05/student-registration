import { pool } from "../../config/db.js";

export const updateSeatNo = async (studentDetails) => {

    const { cet_seat_no, jee_seat_no, application_no } = studentDetails;

    const q =   `UPDATE students
                SET cet_seat_no = (?), jee_seat_no = (?)
                WHERE application_no = (?)`;

    await pool.query(q, [cet_seat_no, jee_seat_no, application_no]);

};