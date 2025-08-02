'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface IdeasTableProps {
  onIdeaSelect?: (idea: string) => void;
}

export default function IdeasTable({ onIdeaSelect }: IdeasTableProps) {
  const [ideas, setIdeas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingIdea, setEditingIdea] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const fetchIdeas = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await axios.get('http://localhost:4000/website-sections/ideas');
      setIdeas(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch website ideas');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const handleEdit = (idea: string) => {
    setEditingIdea(idea);
    setEditValue(idea);
  };

  const handleSave = async () => {
    if (!editValue.trim()) {
      setError('Website idea is required');
      return;
    }

    try {
      setError('');
      await axios.put(`http://localhost:4000/website-sections/idea/${encodeURIComponent(editingIdea!)}`, {
        newIdea: editValue.trim()
      });
      
      setEditingIdea(null);
      setEditValue('');
      fetchIdeas(); // Refresh the list
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update website idea');
    }
  };

  const handleCancel = () => {
    setEditingIdea(null);
    setEditValue('');
    setError('');
  };

  const handleDelete = async (idea: string) => {
    if (!confirm('Are you sure you want to delete this website idea? This action cannot be undone.')) {
      return;
    }

    try {
      setError('');
      await axios.delete(`http://localhost:4000/website-sections/idea/${encodeURIComponent(idea)}`);
      fetchIdeas(); // Refresh the list
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete website idea');
    }
  };

  const handleViewSections = (idea: string) => {
    onIdeaSelect?.(idea);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600 dark:text-gray-300">Loading ideas...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        Stored Website Ideas
      </h2>

      {error && (
        <div className="mb-4 text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md border border-red-200 dark:border-red-800">
          {error}
        </div>
      )}

      {ideas.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No website ideas found. Generate some sections to see them here!
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Website Idea
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {ideas.map((idea, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingIdea === idea ? (
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                      />
                    ) : (
                      <span className="text-sm text-gray-900 dark:text-white">{idea}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    {editingIdea === idea ? (
                      <>
                        <button
                          onClick={handleSave}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleViewSections(idea)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleEdit(idea)}
                          className="text-yellow-600 hover:text-yellow-900 dark:text-yellow-400 dark:hover:text-yellow-300"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(idea)}
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
} 