
    // for image upload
const path = require('path'); // Node.js built-in module used for handling file paths safely. public/images/file.png
const uuid = require("uuid").v4;  // Generates random unique ID.  we dont want original name of images that we upload.

module.exports = {
    fileUpload: async (file) => {
        if (!file) return null;

        try {
            const extension = path.extname(file.name);
            const filename = uuid() + extension;
            const uploadPath = path.join(process.cwd(), "public", "images", filename);

            await file.mv(uploadPath);

            return `/images/${filename}`;
        } catch (err) {
            throw err;
        }
    }
}