import fs from "fs";
import path from "path";

// Köhnə şəkli uploads qovluğundan silir
export const removeUpload = (filename) => {
  if (!filename) return;
  fs.unlink(path.resolve("uploads", filename), () => {});
};
