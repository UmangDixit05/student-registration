import { getMarksByCetSeatNo, getMarksByJeeSeatNo } from "../../models/marksDetails/getsMarks.model.js";
import { updateSeatNo } from "../../models/marksDetails/studentSeatNo.model.js";

export const studentSeatNo = async (req, res) => {

    try {
        const { cet_seat_no, jee_seat_no, application_no } = req.body;

        const studentDetails = {cet_seat_no, jee_seat_no, application_no };

        const user1 = await getMarksByCetSeatNo(cet_seat_no);

        if(!user1){
            return res.status(404).json({ message: "this CET seat number does not exist "});
        }

        const user2 = await getMarksByJeeSeatNo(jee_seat_no);

        if(!user2){
            return res.status(404).json({ message: "this JEE seat number does not exist "});
        }

        await updateSeatNo(studentDetails);
        
        return res.status(200).json({ message: "Student Seat No. Have been updated"})

    } catch (error) {
        console.log("Internal Server Error ",error);
        return res.status(500).json({ message:"Internal Server Error"});
    }

}