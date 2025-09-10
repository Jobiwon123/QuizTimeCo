import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from './quizzes/_util';

// Simple in-memory storage for demo - in production, use cloud storage like Cloudinary or AWS S3
// Using global to persist across requests in development
declare global {
  var uploadedImages: Map<string, string> | undefined;
}

const uploadedImages = globalThis.uploadedImages ?? new Map<string, string>();
globalThis.uploadedImages = uploadedImages;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const auth = await requireAdmin(req, res);
  if (!auth) return;

  if (req.method === 'POST') {
    try {
      const { imageData, fileName, quizId, outcomeKey } = req.body;

      if (!imageData || !fileName) {
        return res.status(400).json({ ok: false, error: 'Missing image data or filename' });
      }

      // Validate image data (base64)
      if (!imageData.startsWith('data:image/')) {
        return res.status(400).json({ ok: false, error: 'Invalid image format' });
      }

      // Generate unique filename
      const timestamp = Date.now();
      const extension = fileName.split('.').pop() || 'jpg';
      const uniqueFileName = `${quizId || 'quiz'}_${outcomeKey || 'outcome'}_${timestamp}.${extension}`;

      // In production, upload to cloud storage here
      // For now, we'll simulate by storing the base64 data
      const imageUrl = `/api/admin/images/${uniqueFileName}`;
      uploadedImages.set(uniqueFileName, imageData);

      return res.status(200).json({
        ok: true,
        imageUrl,
        fileName: uniqueFileName
      });

    } catch (error) {
      console.error('Image upload error:', error);
      return res.status(500).json({ ok: false, error: 'Failed to upload image' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}

// Increase the body size limit for image uploads
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};