import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../lib/prisma'; // Adjust the path based on your project structure
import { Prisma } from '@prisma/client';

/**
 * API handler for deleting a specific post by ID.
 * 
 * Supports:
 *  - DELETE /api/posts/[id]: Deletes a post.
 *
 * @param {NextApiRequest} req The incoming API request.
 * @param {NextApiResponse} res The outgoing API response.
 */
export default async function handle(req: NextApiRequest, res: NextApiResponse) {
  const postId = req.query.id;

  // Ensure postId is a string and represents a valid number
  if (typeof postId !== 'string' || isNaN(Number(postId))) {
    return res.status(400).json({ error: 'Invalid post ID.' });
  }

  const postIdNumber = Number(postId);

  if (req.method === 'DELETE') {
    try {
      // Attempt to delete the post using Prisma
      const deletedPost = await prisma.post.delete({
        where: { id: postIdNumber },
      });
      // Return the deleted post data
      res.status(200).json(deletedPost);
    } catch (error: unknown) {
      // Handle specific Prisma error for record not found
      if (
        error instanceof Error &&
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        (error as { code: unknown }).code === 'P2025'
      ) {
        return res.status(404).json({ error: 'Post not found.' });
      }
      // Handle other potential errors
      console.error('Failed to delete post:', error); // Log error for debugging
      res.status(500).json({ error: 'Internal server error. Failed to delete post.' });
    }
  } else {
    // Handle unsupported HTTP methods
    res.setHeader('Allow', ['DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
} 