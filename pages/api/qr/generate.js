import serverAuth from '@/lib/serverAuth';
import QRCodeService from '@/lib/services/qr-service';
import { db } from '@/lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { currentUser } = await serverAuth(req, res);

    if (!currentUser) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { linkId, options = {} } = req.body;

    if (!linkId) {
      return res.status(400).json({ error: 'Link ID is required' });
    }

    // Fetch link
    const link = await db.link.findUnique({
      where: { id: linkId },
      include: { user: true },
    });

    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    if (link.userId !== currentUser.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Generate full URL for QR code
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const qrUrl = `${baseUrl}/${link.user.handle}?link=${linkId}&qr=true`;

    // Generate QR code
    const qrCode = await QRCodeService.generateQRCode(qrUrl, options);

    // Update link with QR code data
    await db.link.update({
      where: { id: linkId },
      data: {
        qrCodeData: qrCode.dataUrl,
        qrCodeStyle: options,
      },
    });

    return res.status(200).json({
      qrCode,
      success: true,
    });
  } catch (error) {
    console.error('QR Generation Error:', error);
    return res.status(500).json({
      error: 'Failed to generate QR code',
      details: error.message,
    });
  }
}
