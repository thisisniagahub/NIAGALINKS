import { db } from '@/lib/db';
import serverAuth from '@/lib/serverAuth';
import { userUpdateSchema, validate } from '@/lib/validation';

export default async function handler(req, res) {
  // Validate HTTP method
  if (req.method !== 'PATCH' && req.method !== 'DELETE') {
    return res.status(405).json({
      error: 'Method not allowed',
      allowed: ['PATCH', 'DELETE'],
    });
  }

  try {
    // Authenticate user
    const { currentUser } = await serverAuth(req, res);

    if (!currentUser) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'PATCH') {
      try {
        // Validate input data
        const validatedData = validate(userUpdateSchema, req.body);

        // Extract validated fields
        const { username, bio, image, handle } = validatedData;

        // Check if handle is being changed
        if (handle && handle !== currentUser.handle) {
          // Check if the handle already exists
          const existingUser = await db.user.findUnique({
            where: { handle },
            select: { id: true },
          });

          if (existingUser && existingUser.id !== currentUser.id) {
            return res.status(409).json({
              error: 'Handle is already taken',
              field: 'handle',
            });
          }
        }

        // Update user data
        const updateData = {};
        if (username !== undefined) updateData.name = username;
        if (bio !== undefined) updateData.bio = bio;
        if (image !== undefined) updateData.image = image;
        if (handle !== undefined) updateData.handle = handle;

        const updatedUser = await db.user.update({
          where: { id: currentUser.id },
          data: {
            ...updateData,
            updatedAt: new Date(),
          },
          select: {
            id: true,
            name: true,
            handle: true,
            bio: true,
            image: true,
            email: true,
            themePalette: true,
            buttonStyle: true,
            linksLocation: true,
            updatedAt: true,
          },
        });

        return res.status(200).json({
          success: true,
          data: updatedUser,
        });
      } catch (validationError) {
        // Handle validation errors
        if (validationError.status === 400) {
          return res.status(400).json(validationError);
        }

        console.error('Update error:', validationError);
        return res.status(500).json({
          error: 'Failed to update profile',
          message:
            process.env.NODE_ENV === 'development'
              ? validationError.message
              : 'Internal server error',
        });
      }
    } else if (req.method === 'DELETE') {
      try {
        // Soft delete or archive user account
        // In production, you might want to soft delete instead
        await db.user.update({
          where: { id: currentUser.id },
          data: {
            deletedAt: new Date(),
            email: `deleted_${currentUser.id}@deleted.com`,
            handle: `deleted_${currentUser.id}`,
          },
        });

        // Alternatively, hard delete:
        // await db.user.delete({
        //   where: { id: currentUser.id }
        // });

        return res.status(204).end();
      } catch (deleteError) {
        console.error('Delete error:', deleteError);
        return res.status(500).json({
          error: 'Failed to delete account',
          message:
            process.env.NODE_ENV === 'development'
              ? deleteError.message
              : 'Internal server error',
        });
      }
    }
  } catch (authError) {
    console.error('Authentication error:', authError);
    return res.status(401).json({
      error: 'Authentication failed',
      message: 'Please login and try again',
    });
  }
}
