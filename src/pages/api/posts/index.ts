import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '../../../generated/prisma'; // Adjust the import path based on your project structure

// Instantiate Prisma Client
// It's recommended to instantiate PrismaClient outside the handler function
// to avoid creating too many connections.
const prisma = new PrismaClient();

/**
 * API handler for fetching all posts.
 * 
 * @param req - The incoming API request object.
 * @param res - The outgoing API response object.
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    // Fetch all posts from the database, including author information
    const posts = await prisma.post.findMany({
      include: {
        author: { // Include the related User model
          select: { // Select specific fields from the User model
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc', // Order posts by creation date, newest first
      },
    });

    // Return the fetched posts
    return res.status(200).json(posts);
  } catch (error) {
    // Log any errors that occur during the fetch
    console.error('Failed to fetch posts:', error);
    // Return an internal server error response
    return res.status(500).json({ message: 'Internal Server Error' });
  } finally {
    // Disconnect Prisma Client - Important for serverless environments
    // to prevent connection leaks.
    // await prisma.$disconnect(); // Consider if this is needed based on your deployment strategy
  }
}
