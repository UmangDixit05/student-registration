export const insertIntoProofs = async (connection, uploadedFiles) => {
    const q = "INSERT INTO proofs(`aadhar`, `cet_marksheet`, `jee_marksheet`) VALUES (?)";

    const [result] = await connection.query(q, [uploadedFiles]);

    return result.insertId;
}

export const insertProofId = async (connection, studentsData) => {

    const q = "UPDATE students SET proof_id = ? WHERE application_no = ?";

    await connection.query(q, studentsData);

}