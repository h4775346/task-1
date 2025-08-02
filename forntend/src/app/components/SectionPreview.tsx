'use client';

import LoadingSpinner from './LoadingSpinner';

interface WebsiteSection {
  _id: string;
  title: string;
  content: string;
  websiteIdea: string;
}

interface SectionPreviewProps {
  sections: WebsiteSection[];
  isLoading?: boolean;
}

export default function SectionPreview({ sections, isLoading = false }: SectionPreviewProps) {
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto mt-8">
        <LoadingSpinner size="lg" text="Generating website sections..." />
      </div>
    );
  }

  if (sections.length === 0) {
    return null;
  }


  return (

    <div className="max-w-4xl mx-auto mt-8">
      <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
        <p className="text-green-800 dark:text-green-400 text-sm">
          ✅ Sections have been generated and stored in the database successfully!
        </p>
      </div>
      <h3 className="text-xl mt-6 mb-10 font-semibold mb-4 text-gray-800 dark:text-white">
        Generated Sections for: {sections[0]?.websiteIdea}
      </h3>

      <div className="grid gap-6">
        {sections.map((section) => (
          <div
            key={section._id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-blue-500 border border-gray-200 dark:border-gray-700"
          >
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {section.title}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>


    </div>
  );
} 