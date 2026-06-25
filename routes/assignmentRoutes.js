const express = require("express");
const fs = require("fs");
const path = require("path");
const os = require("os");
const upload = require("../middleware/upload");
const router = express.Router();

const templatePath = path.join(__dirname, "../data.json");
const FILE = path.join(os.tmpdir(), "assignment_data.json");

// Read Data
function getData() {
    try {
        if (!fs.existsSync(FILE)) {
            if (fs.existsSync(templatePath)) {
                const data = fs.readFileSync(templatePath, "utf-8");
                fs.writeFileSync(FILE, data);
            } else {
                fs.writeFileSync(FILE, "[]");
            }
        }
        const data = fs.readFileSync(FILE, "utf-8");
        if (!data.trim()) {
            return [];
        }
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading assignment data:", err);
        return [];
    }
}

// Save Data
function saveData(data) {
    try {
        fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error("Error saving assignment data:", err);
    }
}

// SINGLE FILE UPLOAD
router.post("/submit", upload.single("assignment"), (req, res) => {
    if (!req.file) {
        return res.status(400).send("No file uploaded");
    }
    const data = getData();
    const student = {
        id: Date.now(),
        name: req.body.name,
        rollNo: req.body.rollNo,
        fileName: req.file.filename
    };
    data.push(student);
    saveData(data);
    res.redirect("/submissions");
});

// MULTIPLE FILE UPLOAD
router.post("/multiple", upload.array("assignments", 5), (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).send("No files uploaded");
    }
    const data = getData();
    req.files.forEach((file, index) => {
        const student = {
            id: Date.now() + index,
            name: req.body.name,
            rollNo: req.body.rollNo,
            fileName: file.filename
        };
        data.push(student);
    });
    saveData(data);
    res.redirect("/submissions");
});

// VIEW ALL SUBMISSIONS
router.get("/submissions", (req, res) => {
    const data = getData();
    res.json(data);
});

// DELETE SUBMISSION
router.delete("/submission/:id", (req, res) => {
    let data = getData();
    const student = data.find(s => s.id == req.params.id);

    if (!student) {
        return res.send("Submission Not Found");
    }
    const filePath = path.join(os.tmpdir(), student.fileName);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
    data = data.filter(s => s.id != req.params.id);
    saveData(data);
    res.send("Submission Deleted");
});

module.exports = router;