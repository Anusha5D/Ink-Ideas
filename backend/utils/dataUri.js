// backend/utils/dataUri.js
const getDataUri = (file) => {
    if (!file || !file.buffer || !file.originalname) return null;

    const fileExt = file.originalname.split('.').pop();
    const base64 = file.buffer.toString('base64');
    const mimeType = file.mimetype; // multer automatically gives this

    return {
        content: `data:${mimeType};base64,${base64}`,
        mimeType
    };
};

export default getDataUri;
