import express from "express";
import { addMed ,listMed ,removeMed} from "../controllers/medController.js";
import multer from "multer";
import path from "path";

const medRouter = express.Router();

// Image storage configuration
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "uploads/"); // ensure folder exists
    },
    filename: function(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage: storage });

// Route definition
medRouter.post("/add", upload.single("image"), addMed);
medRouter.get("/list", listMed);
medRouter.post("/remove", removeMed);


export default medRouter;
