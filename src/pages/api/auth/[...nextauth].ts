import NextAuth, { type NextAuthOptions } from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { PrismaClient } from '../../../generated/prisma'; // Adjust import path if needed

// Instantiate Prisma Client
const prisma = new PrismaClient();

/**
 * NextAuth configuration options.
 * 
 * @see https://next-auth.js.org/configuration/options
 */
export const authOptions: NextAuthOptions = {
  // Configure the Prisma adapter
  adapter: PrismaAdapter(prisma),
  
  // Configure one or more authentication providers
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID ?? '',
      clientSecret: process.env.GITHUB_SECRET ?? '',
    }),
    // ...add more providers here if needed
  ],

  // Optional: Configure session strategy (e.g., jwt, database)
  // session: {
  //   strategy: "database", // Use database sessions with the adapter
  //   maxAge: 30 * 24 * 60 * 60, // 30 days
  //   updateAge: 24 * 60 * 60, // 24 hours
  // },

  // Optional: Add custom pages for sign-in, sign-out, error, etc.
  // pages: {
  //   signIn: '/auth/signin',
  //   signOut: '/auth/signout',
  //   error: '/auth/error', // Error code passed in query string as ?error=
  //   verifyRequest: '/auth/verify-request', // (used for email/passwordless sign in)
  //   newUser: '/auth/new-user' // New users will be directed here on first sign in (leave the property out if not of interest)
  // },

  // Optional: Add callbacks for more control over the authentication flow
  // callbacks: {
  //   async session({ session, user }) {
  //     // Send properties to the client, like an access_token and user id from a provider.
  //     session.userId = user.id;
  //     return session;
  //   }
  // },

  // Optional: Enable debug messages in the console if you are having problems
  // debug: process.env.NODE_ENV === 'development',
};

// Export the NextAuth handler with the configured options
export default NextAuth(authOptions);
