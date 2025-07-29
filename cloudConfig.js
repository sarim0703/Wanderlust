const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    CLOUD_NAME: process.env.cloud_name,
    CLOUD_API_KEY: process.env.cloud_api_key,
    CLOUD_API_SECRET: process.env.cloud_api_secret
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'wanderlust_DEV',
    allowed_formats: ['png','jpg','jpeg'],
  }
});

module.exports = {
    cloudinary,
    storage
}