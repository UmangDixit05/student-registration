import { pool } from "../../config/db.js";

export const getMarksByCetSeatNo = async(cet_seat_no) => {
    
    const q = "SELECT * FROM cet_marks WHERE seat_no = (?)";
    const [result] = await pool.query(q, [cet_seat_no]);
    return result[0];

}

export const getMarksByJeeSeatNo = async(jee_seat_no) => {
    
    const q = "SELECT * FROM jee_marks WHERE seat_no = (?)";
    const [result] = await pool.query(q, [jee_seat_no]);
    return result[0];
    
}