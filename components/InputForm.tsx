
import React, { useState } from 'react';
import { PlayIcon } from './icons';

interface InputFormProps {
  onStart: (youtubeUrl: string, outputName: string) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onStart, isLoading }) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [outputName, setOutputName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (youtubeUrl.trim()) {
      onStart(youtubeUrl, outputName.trim());
    }
  };
  
  const sanitizeForFolderName = (value: string) => {
    return value.toLowerCase().replace(/[^a-z0-9_-]/g, '-').replace(/-+/g, '-');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="youtubeUrl" className="block text-sm font-medium text-brand-subtle mb-2">
          YouTube Video Link
        </label>
        <input
          type="url"
          id="youtubeUrl"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          required
          disabled={isLoading}
          className="w-full bg-brand-bg border border-brand-primary/30 rounded-lg px-4 py-3 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
        />
      </div>
      <div>
        <label htmlFor="outputName" className="block text-sm font-medium text-brand-subtle mb-2">
          Custom Output Folder Name (Optional)
        </label>
        <input
          type="text"
          id="outputName"
          value={outputName}
          onChange={(e) => setOutputName(sanitizeForFolderName(e.target.value))}
          placeholder="e.g., ancient-pyramids-explained"
          disabled={isLoading}
          className="w-full bg-brand-bg border border-brand-primary/30 rounded-lg px-4 py-3 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !youtubeUrl.trim()}
        className="w-full flex items-center justify-center gap-3 bg-brand-primary hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:bg-brand-subtle disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          <>
            <PlayIcon className="w-5 h-5" />
            Start Workflow
          </>
        )}
      </button>
    </form>
  );
};
