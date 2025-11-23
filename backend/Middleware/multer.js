// const multer = require("multer");
// const path = require('path');


// const storage = multer.diskStorage({
//   destination: (req, file, callback) => {
//     callback(null, "./uploads"); 
//   },
//   filename: (req, file, callback) => {
//     callback(null, Date.now() + "-" + file.originalname);
//   }
// });
// const upload = multer({ storage });

// module.exports = upload;

const multer = require("multer");
const fs = require('fs');
const path = require('path');

// Define uploads folder
const uploadDir = path.join(__dirname, '../uploads');

// Create folder if it doesn't exist
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// // Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

// Multer middleware
const upload = multer({ storage });
module.exports = upload;

