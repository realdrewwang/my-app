import React, { useState } from 'react';

/**
 * Interface for the props accepted by the CreatePostForm component.
 */
interface CreatePostFormProps {
  /**
   * Callback function to handle form submission.
   * Takes the title and body of the new post as arguments.
   * 
   * @param title - The title of the post.
   * @param body - The body content of the post.
   */
  onSubmit: (title: string, body: string) => void;
}

/**
 * CreatePostForm Component
 * 
 * Provides a form for users to create a new post.
 * Includes fields for title and body, styled with Tailwind CSS.
 * 
 * @param {CreatePostFormProps} props - The properties passed to the component.
 * @param {function} props.onSubmit - Callback function executed when the form is submitted.
 * @returns {JSX.Element} The rendered form component.
 */
const CreatePostForm: React.FC<CreatePostFormProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  /**
   * Handles the form submission event.
   * Prevents the default form submission behavior and calls the onSubmit prop
   * with the current title and body state.
   * It also resets the form fields.
   * 
   * @param {React.FormEvent<HTMLFormElement>} event - The form submission event.
   */
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Basic validation: Ensure title and body are not empty
    if (!title.trim() || !body.trim()) {
      // REVIEW: Consider adding user feedback for validation errors (e.g., alert, inline message).
      alert('Please enter both title and body.');
      return;
    }
    onSubmit(title, body);
    // Reset form fields after submission
    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border border-gray-200 rounded-lg shadow-md">
      <div>
        <label htmlFor="postTitle" className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          type="text"
          id="postTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required // HTML5 validation
        />
      </div>
      <div>
        <label htmlFor="postBody" className="block text-sm font-medium text-gray-700 mb-1">
          Body
        </label>
        <textarea
          id="postBody"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={4}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required // HTML5 validation
        />
      </div>
      <div>
        <button
          type="submit"
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Create Post
        </button>
      </div>
    </form>
  );
};

export default CreatePostForm; 