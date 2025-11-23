import { NextResponse } from 'next/server';
import { uploadImage } from '@/lib/cloudinary';

export async function POST(request: Request) {
    try {
        const data = await request.formData();
        const file: File | null = data.get('file') as unknown as File;

        if (!file) {
            return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
        }

        // Upload to Cloudinary
        const url = await uploadImage(file);

        return NextResponse.json({ success: true, url });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 });
    }
}
