'use client';

import { useEffect, useState } from 'react';
import Toolbar from './components/Toolbar';
import WebsiteForm from './components/WebsiteForm';
import SectionPreview from './components/SectionPreview';
import IdeasTable from './components/IdeasTable';

interface WebsiteSection {
  _id: string;
  title: string;
  content: string;
  websiteIdea: string;
}

export default function Home() {
  const [sections, setSections] = useState<WebsiteSection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<string>('');
  useEffect(() => {
    if (sections.length > 0) {
      const el = document.getElementById('section-preview');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [sections]);
  const handleSectionsGenerated = (newSections: WebsiteSection[]) => {
    setSections(newSections);
    setSelectedIdea(newSections[0]?.websiteIdea || '');
  };

  const handleLoadingState = (loading: boolean) => {
    setIsLoading(loading);
  };

  const handleIdeaSelect = async (idea: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`http://localhost:4000/website-sections/idea/${encodeURIComponent(idea)}`);
      if (response.ok) {
        const sectionsData = await response.json();
        setSections(sectionsData);
        setSelectedIdea(idea);
      }
    } catch (error) {
      console.error('Failed to fetch sections for idea:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Toolbar />
      <main className="py-8">
        <div className="container mx-auto px-4 space-y-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Website Section Generator
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Enter your website idea and get AI-generated sections for your landing page
            </p>
          </div>

          <WebsiteForm
            onSectionsGenerated={handleSectionsGenerated}
            onLoadingStateChange={handleLoadingState}
          />

          <IdeasTable
            onIdeaSelect={handleIdeaSelect}
          />

          {sections.length > 0 && (
            <div id="section-preview">
              <SectionPreview
                sections={sections}
                isLoading={isLoading}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
