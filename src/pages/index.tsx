import React from 'react';
import PostItem from '../components/PostItem'; // Corrected path

/**
 * Represents the structure of a single post.
 */
interface Post {
  id: number;
  title: string;
  body: string;
}

/**
 * Mock data for posts.
 * In a real application, this data would likely be fetched from an API.
 */
const mockPosts: Post[] = [
  { id: 1, title: 'First Post', body: 'This is the content of the first post.' },
  { id: 2, title: 'Second Post', body: 'This is the content of the second post.' },
  { id: 3, title: 'Third Post', body: 'This is the content of the third post.' },
  // REVIEW: Consider implementing data fetching logic here (e.g., using getServerSideProps or getStaticProps).
];

/**
 * HomePage Component
 * 
 * Displays a list of posts fetched (currently mocked) and renders them
 * using the PostItem component.
 * 
 * @returns {JSX.Element} The rendered home page with a list of posts.
 */
const HomePage: React.FC = () => {
  // TODO: Implement actual data fetching logic instead of using mock data.
  const posts = mockPosts;

  return (
    <div>
      <h1>Blog Posts</h1>
      {
        /* Error Handling: Check if posts array is available and not empty */
        posts && posts.length > 0 ? (
          posts.map((post) => (
            <PostItem key={post.id} title={post.title} body={post.body} />
          ))
        ) : (
          <p>No posts available.</p> // Display message if no posts
        )
      }
    </div>
  );
};

export default HomePage;
