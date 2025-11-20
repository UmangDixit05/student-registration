import { getMarksByCetSeatNo, getMarksByJeeSeatNo } from "../../models/marksDetails/getsMarks.model.js";

export const cetMarks = async(req, res) => {
    
    try {
        const { cet_seat_no } = req.body;

        const user = await getMarksByCetSeatNo(cet_seat_no);
        
        if(!user) {
            return res.status(404).json({ message: "This seat no. does not exist" });
        }


        return res.status(200).json({ user });

    } catch (error) {
        console.log("Internal Server Error", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
    
}

export const jeeMarks = async(req, res) => {
    
    try {
        const { jee_seat_no } = req.body;

        const user = await getMarksByJeeSeatNo(jee_seat_no);
        
        if(!user) {
            return res.status(404).json({ message: "This seat no. does not exist" });
        }

        return res.status(200).json({ user });

    } catch (error) {
        console.log("Internal Server Error", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
    
}