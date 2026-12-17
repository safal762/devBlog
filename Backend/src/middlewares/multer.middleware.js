import { fileURLToPath } from "node:url";
import path from "node:path";
import multer from "multer"
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(_dirname, "../../public"));
  },
  filename: function (req, file, cb) {
    
    let filename = `${Date.now()}-${file.originalname}`;
    cb(null, filename);
  },
});

export const upload = multer({ storage: storage });
