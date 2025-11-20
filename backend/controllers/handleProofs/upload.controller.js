import { pool } from "../../config/db.js"; 
import { insertIntoProofs, insertProofId } from "../../models/handleProofs/upload.model.js";

export const uploadFiles = async (req, res) => {

    const connection = await pool.getConnection();

    try {

        const { applicationNo } = req.body;

        if (!applicationNo) {
          return res.status(400).json({ message: "applicationNo is required in the form data." });
        }

        await connection.beginTransaction();


        const aadhar = req.files?.aadhar?.[0];
        const cetMarks = req.files?.cetMarks?.[0];
        const jeeMarks = req.files?.jeeMarks?.[0];

        const uploadedFiles = [aadhar.filename, cetMarks.filename, jeeMarks.filename];

        const proofId = await insertIntoProofs(connection, uploadedFiles);

        const studentsData = [proofId, applicationNo];

        await insertProofId(connection, studentsData);

        await connection.commit();
      
        res.json({
          message: "Files uploaded successfully!",
          files: {
            aadhar: aadhar?.path,
            cetMarks: cetMarks?.path,
            jeeMarks: jeeMarks?.path,
          },
        });

    } catch (error) {

        if (connection){
          try {
            await connection.rollback();
          } catch (rollbackError) {
            console.error("error durng rollback", rollbackError);
          }
        } 
        console.log("Internal server error", error);
        res.status(500).json({ message: "Error in Uploading pictures" });
    } finally {
      connection.release();
    }
    
  };
  