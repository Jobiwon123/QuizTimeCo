import type { NextApiRequest, NextApiResponse } from 'next';

// Simple in-memory storage for demo - matches the upload-image.ts storage
declare global {
  var uploadedImages: Map<string, string> | undefined;
}

const uploadedImages = globalThis.uploadedImages ?? new Map<string, string>();
globalThis.uploadedImages = uploadedImages;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { filename } = req.query as { filename: string };

    if (!filename) {
      return res.status(400).json({ error: 'Filename required' });
    }

    const imageData = uploadedImages.get(filename);
    
    if (!imageData) {
      return res.status(404).json({ error: 'Image not found' });
    }

    // Extract the base64 data and content type
    const matches = imageData.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return res.status(400).json({ error: 'Invalid image data' });
    }

    const contentType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year
    res.send(buffer);
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}