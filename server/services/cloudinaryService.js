import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localUploadsDir = path.resolve(__dirname, '../uploads');

export function isCloudinaryConfigured() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const key = process.env.CLOUDINARY_API_KEY?.trim();
  const secret = process.env.CLOUDINARY_API_SECRET?.trim();
  return Boolean(
    cloud &&
      key &&
      secret &&
      cloud !== 'your_cloud_name' &&
      key !== 'your_cloudinary_api_key' &&
      secret !== 'your_cloudinary_api_secret'
  );
}

function ensureCloudinaryConfig() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true,
  });
}

export function getCloudinaryStatus() {
  return {
    configured: isCloudinaryConfigured(),
    cloudName: isCloudinaryConfigured() ? process.env.CLOUDINARY_CLOUD_NAME.trim() : null,
    folder: process.env.CLOUDINARY_FOLDER || 'rvs-law-associates/blogs',
  };
}

export async function uploadImageAsset(fileBuffer, originalName = 'image.jpg', mimeType = 'image/jpeg', folderOverride) {
  const folder = folderOverride || process.env.CLOUDINARY_FOLDER || 'rvs-law-associates/blogs';

  if (isCloudinaryConfigured()) {
    ensureCloudinaryConfig();

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (error, uploaded) => {
          if (error) return reject(error);
          return resolve(uploaded);
        }
      );
      uploadStream.end(fileBuffer);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      provider: 'cloudinary',
    };
  }

  // Development fallback if Cloudinary credentials have not been set yet
  if (!fs.existsSync(localUploadsDir)) {
    fs.mkdirSync(localUploadsDir, { recursive: true });
  }
  const safeBase = originalName.replace(/[^a-zA-Z0-9.-]/g, '_').replace(/\.[^.]+$/, '');
  const ext = mimeType.split('/')[1]?.replace('jpeg', 'jpg') || 'jpg';
  const filename = `${Date.now()}-${safeBase}.${ext}`;
  const fullPath = path.join(localUploadsDir, filename);
  await fs.promises.writeFile(fullPath, fileBuffer);

  return {
    url: `/uploads/${filename}`,
    publicId: `local:${filename}`,
    width: null,
    height: null,
    format: ext,
    provider: 'local-fallback',
  };
}

export async function deleteImageAsset(publicId) {
  if (!publicId) return { deleted: false };

  if (publicId.startsWith('local:')) {
    const filename = publicId.replace('local:', '');
    const fullPath = path.join(localUploadsDir, path.basename(filename));
    if (fs.existsSync(fullPath)) {
      await fs.promises.unlink(fullPath);
    }
    return { deleted: true, provider: 'local-fallback' };
  }

  if (!isCloudinaryConfigured()) {
    return { deleted: false, reason: 'Cloudinary not configured' };
  }

  ensureCloudinaryConfig();
  const res = await cloudinary.uploader.destroy(publicId);
  return { deleted: res.result === 'ok', result: res.result, provider: 'cloudinary' };
}
