import fs from "fs";

export const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Not found: ${req.originalUrl}` });
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  // Xəta olarsa yüklənmiş faylı silirik
  if (req.file) fs.unlink(req.file.path, () => {});

  let status = err.status || 500;
  let message = err.message || "Something went wrong!";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  }
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid id";
  }
  if (err.code === 11000) {
    status = 409;
    message = `${Object.keys(err.keyValue).join(", ")} already exists`;
  }
  if (err.name === "MulterError") status = 400;

  res.status(status).json({ success: false, status, message });
};
