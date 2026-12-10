import multer from 'multer';
import path from 'path';

// Photo kahan save hogi?
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Photo ka naam - time + original naam, taake duplicate na ho
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// Sirf photo allow karo
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Sirf image file allow hai'), false);
  }
};

const upload = multer({ storage, fileFilter });
export default upload;