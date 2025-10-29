import medModel from "../models/medModel.js";
import fs from "fs";

// Add medicine
const addMed = async (req, res) => {
    console.log("REQ FILE:", req.file);  // Debugging line
    console.log("REQ BODY:", req.body);  // Debugging line

    if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const image_filename = req.file.filename;

    const Med = new medModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    });

    try {
        await Med.save();
        res.json({ success: true, message: "Medicine added successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to add medicine", error: error.message });
    }
};

// all medicine list
const listMed = async (req, res) => {
    try {
        const meds = await medModel.find({});
        res.json({ success: true, data: meds });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Failed to retrieve medicines", error: error.message });
    }
}

// remove medicine
const removeMed = async (req, res) => {
    try {
        const med = await medModel.findById(req.body.id);
        if (!med) {
            return res.status(404).json({ success: false, message: "Medicine not found" });
        }
        if (med.image) {
            fs.unlink(`uploads/${med.image}`, (err) => {
                if (err) console.log("Image delete error:", err);
            });
        }
        await medModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Medicine removed successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Failed to remove medicine" });
    }
};

export { addMed, listMed, removeMed };
// filepath: c:\Users\D S YADAV\Desktop\Med-Del\backend\controllers\medController.js