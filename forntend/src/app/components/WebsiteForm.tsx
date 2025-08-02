'use client';

import { useState } from 'react';
import axios from 'axios';

interface WebsiteSection {
  _id: string;
  title: string;
  content: string;
  websiteIdea: string;
}

interface WebsiteFormProps {
  onSectionsGenerated: (sections: WebsiteSection[]) => void;
  onLoadingStateChange?: (loading: boolean) => void;
}

export default function WebsiteForm({ onSectionsGenerated, onLoadingStateChange }: WebsiteFormProps) {
  const [websiteIdea, setWebsiteIdea] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!websiteIdea.trim()) {
      setError('Please enter a website idea');
      return;
    }

    setIsLoading(true);
    onLoadingStateChange?.(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:4000/website-sections/generate', {
        websiteIdea: websiteIdea.trim(),
      });
      
      onSectionsGenerated(response.data);
      setWebsiteIdea('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate sections. Please try again.');
    } finally {
      setIsLoading(false);
      onLoadingStateChange?.(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        Generate Website Sections
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="websiteIdea" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Website Idea
          </label>
          <input
            type="text"
            id="websiteIdea"
            value={websiteIdea}
            onChange={(e) => setWebsiteIdea(e.target.value)}
            placeholder="e.g., Landing page for bakery"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            disabled={isLoading}
          />
        </div>

        {error && (
          <div className="text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generating...' : 'Generate Sections'}
        </button>
      </form>
    </div>
  );
} 