import multer from "multer";
import path from "path";
import InvariantError from "../exceptions/InvariantError.js";

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "uploads/"); // Folder tempat file disimpan
    },
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(
            null,
            file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname),
        );
    },
});

// Middleware multer untuk spesifik 'document' sesuai kriteria
const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        // Pastikan key/field name adalah 'document'
        if (file.fieldname !== "document") {
            return cb(
                new InvariantError("Field name untuk upload file harus 'document'"),
            );
        }
        cb(null, true);
    },
});

export default upload;
