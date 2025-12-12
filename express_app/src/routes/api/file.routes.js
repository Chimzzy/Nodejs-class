const express = require("express");
const fs = require("fs");
const path = require("path")
const router = express.Router();
const multer = require("multer");

const upload = multer({
  dest: "uploads/",
});

// Get all files
router.get("/",  (req, res, next) => {
  const files = []
  res.sendFile(path.join(__dirname,'../../', '../templates/upload.html'));
});

//Get files by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const file = id
  return res.send(file);
});

// upload files
router.post("/upload", upload.single("file"), (req,res) => {
    const file = req.file;
    res.send({
        message: "Uploaded successfully",
        saved_as: req.file.filename,
        original_name: file.filename,
        size: file.size,
    })
});

router.delete("/:id", (req,res) =>{
    return res.send({})
})

// delete all files
// delete all files
router.delete("/", (req, res) => {
    const uploadsDir = path.join(__dirname, "../../../uploads");

    fs.readdir(uploadsDir, (err, files) => {
        if (err) {
            return res.send({
                message: "An error occurred while deleting files",
                error: err
            });
        }

        // delete each file
        files.forEach(file => {
            fs.unlink(path.join(uploadsDir, file), (err) => {
                if (err) {
                    console.error("Failed to delete file:", file);
                }
            });
        });

        return res.send({ message: "All files have been deleted" });
    });
});


module.exports = router;
