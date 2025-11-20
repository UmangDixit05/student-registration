
import multer from "multer";
import fs from "fs";

const ensureDirExists = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "uploads/";

    switch (file.fieldname) {
      case "aadhar":
        folder += "aadhar/";
        break;
      case "cetMarks":
        folder += "cetMarks/";
        break;
      case "jeeMarks":
        folder += "jeeMarks/";
        break;
      default:
        folder += "others/";
    }

    ensureDirExists(folder);
    cb(null, folder);
  },

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

export const upload = multer({ storage });
