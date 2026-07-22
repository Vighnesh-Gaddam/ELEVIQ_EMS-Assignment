import multer from "multer";

// Store the file in memory; we stream it to Cloudinary ourselves
// (see utils/cloudinaryUpload.js) since multer-storage-cloudinary
// does not support the Cloudinary v2 SDK.
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

export default upload;
