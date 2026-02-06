import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    cb(null, req.app.locals.uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  }
});

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
  // TODO: swap to S3 or cloud storage for production.
});
