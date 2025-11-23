import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;

// Upload image to Cloudinary
export async function uploadImage(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream(
                {
                    folder: 'rimavintage/products',
                    transformation: [
                        { width: 1200, height: 1600, crop: 'limit' },
                        { quality: 'auto' },
                        { fetch_format: 'auto' }, // Auto WebP conversion
                    ],
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result!.secure_url);
                }
            )
            .end(buffer);
    });
}

// Get optimized image URL
export function getOptimizedImageUrl(
    url: string,
    options?: {
        width?: number;
        height?: number;
        quality?: number;
    }
): string {
    if (!url.includes('cloudinary')) return url; // Not a Cloudinary URL

    const transformations = [];

    if (options?.width) transformations.push(`w_${options.width}`);
    if (options?.height) transformations.push(`h_${options.height}`);
    if (options?.quality) transformations.push(`q_${options.quality}`);

    transformations.push('f_auto'); // Auto format

    return url.replace('/upload/', `/upload/${transformations.join(',')}/`);
}
