import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';

console.log('Cloudinary env', {
  name: process.env.CLOUDINARY_NAME,
  key: process.env.CLOUDINARY_API_KEY ? 'set' : 'unset',
  secret: process.env.CLOUDINARY_SECRET_KEY ? 'set' : 'unset',
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

cloudinary.api.ping()
  .then((res) => {
    console.log('ping ok', res);
    process.exit(0);
  })
  .catch((err) => {
    console.error('ping err', err);
    process.exit(1);
  });
