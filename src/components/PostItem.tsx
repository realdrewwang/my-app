import React from 'react';

/**
 * Interface for the props accepted by the PostItem component.
 */
interface PostItemProps {
  title: string;
  body: string;
}

/**
 * PostItem Component
 * 
 * Renders a single post with its title and body.
 * Designed for reusability within a list of posts.
 * 
 * @param {PostItemProps} props - The properties passed to the component.
 * @param {string} props.title - The title of the post.
 * @param {string} props.body - The main content of the post.
 * @returns {JSX.Element} The rendered post item.
 */
const PostItem: React.FC<PostItemProps> = ({ title, body }) => {
  // REVIEW: Consider adding more sophisticated styling or hover effects.
  return (
    <div className="border border-gray-300 rounded-md my-4 p-4 shadow-sm">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-700">{body}</p>
    </div>
  );
};

export default PostItem; 