import React, { useState } from 'react';
import { ResultData } from '../types';
import { DownloadIcon, ScriptIcon, AudioIcon, ZipIcon, VideoIcon, RefreshIcon } from './icons';

// Declare JSZip and FileSaver from global scope (included in index.html)
declare const JSZip: any;
declare const saveAs: any;

interface ResultsDisplayProps {
  data: ResultData;
  onNewJob: () => void;
  isHistoryView?: boolean;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data, onNewJob, isHistoryView = false }) => {
  const {
    outputName,
    titles,
    script,
    thumbnails,
    voiceoverUrl,
    originalVideoUrl,
  } = data;
  
  const [language, setLanguage] = useState('English');
  const [isRegenerating, setIsRegenerating] = useState(false);

  const topTitle = titles[0]?.title || 'Generated Title';
  
  const handleRegenerate = () => {
    // In a real app, this would trigger a call to the backend
    // with the original transcript and the new language.
    setIsRegenerating(true);
    console.log(`Regenerating script for "${outputName}" in ${language}...`);
    setTimeout(() => {
        alert(`Script regeneration for "${outputName}" in ${language} has been initiated!`);
        setIsRegenerating(false);
    }, 1500);
  };


  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleDownloadText = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, filename);
  };

  const handleDownloadZip = async () => {
    const zip = new JSZip();

    // Add script and titles
    const titlesText = titles.map(t => `${t.title} (Score: ${t.score})`).join('\n');
    const combinedText = `--- TITLES ---\n\n${titlesText}\n\n--- SCRIPT ---\n\n${script}`;
    zip.file("script_and_titles.txt", combinedText);

    // Add voiceover
    const voResponse = await fetch(voiceoverUrl);
    const voBlob = await voResponse.blob();
    zip.file("voiceover.mp3", voBlob);

    // Add thumbnails
    const thumbsFolder = zip.folder("thumbnails");
    for (let i = 0; i < thumbnails.length; i++) {
        const thumbResponse = await fetch(thumbnails[i].url);
        const thumbBlob = await thumbResponse.blob();
        thumbsFolder!.file(`thumbnail_${i + 1}.jpg`, thumbBlob);
        thumbsFolder!.file(`thumbnail_${i + 1}_prompt.txt`, thumbnails[i].prompt);
    }
    
    // Add original video (mock)
    // In a real scenario, this would be a real download
    const videoResponse = await fetch(originalVideoUrl);
    const videoBlob = await videoResponse.blob();
    zip.file("original_video.mp4", videoBlob);


    zip.generateAsync({ type: "blob" }).then(function (content: any) {
      saveAs(content, `${outputName}.zip`);
    });
  };

  return (
    <div className="animate-fade-in space-y-8">
      <header className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-text">
            {isHistoryView ? `Job: ${outputName}` : 'Workflow Complete!'}
        </h2>
        <p className="text-brand-subtle mt-1">
            {isHistoryView ? 'Viewing details for a past generation.' : 'Your video package is ready.'}
        </p>
      </header>
      
      <div className="p-6 bg-brand-bg rounded-lg">
        <h3 className="font-bold text-brand-secondary mb-2">Top Ranked Title</h3>
        <p className="text-xl font-semibold">{topTitle}</p>
      </div>

      <div className="p-6 bg-brand-bg rounded-lg">
        <h3 className="font-bold text-brand-secondary mb-2">Script Preview</h3>
        <p className="text-brand-subtle text-sm leading-relaxed max-h-32 overflow-y-auto pr-2">
          {script.substring(0, 400)}...
        </p>
      </div>

      {/* --- Regeneration Panel --- */}
      <div className="p-6 bg-brand-bg rounded-lg">
        <h3 className="font-bold text-brand-secondary mb-3">Regenerate Script</h3>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="w-full sm:w-auto flex-grow">
                <label htmlFor="language" className="sr-only">Language</label>
                <select 
                    id="language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-brand-surface border border-brand-primary/30 rounded-lg px-4 py-2.5 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary transition duration-200"
                >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Japanese</option>
                    <option>Hindi</option>
                </select>
            </div>
            <button 
                onClick={handleRegenerate}
                disabled={isRegenerating}
                className="w-full sm:w-auto bg-brand-secondary text-white font-bold py-2.5 px-6 rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-transform transform hover:scale-105 disabled:bg-brand-subtle disabled:scale-100"
            >
                {isRegenerating ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : (
                    <RefreshIcon className="w-5 h-5"/>
                )}
                Regenerate
            </button>
        </div>
      </div>
      
      <div className="p-6 bg-brand-bg rounded-lg">
        <h3 className="font-bold text-brand-secondary mb-2">AI Generated Thumbnails</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {thumbnails.map((thumb, index) => (
            <div key={index} className="group relative aspect-video overflow-hidden rounded-lg">
              <img src={thumb.url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xs text-center">{thumb.prompt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-6 bg-brand-bg rounded-lg">
        <h3 className="font-bold text-brand-secondary mb-2">AI Voiceover</h3>
        <audio controls src={voiceoverUrl} className="w-full">
          Your browser does not support the audio element.
        </audio>
      </div>

      <div className="pt-6 border-t border-brand-primary/20">
        <h3 className="text-xl font-bold text-center mb-4">Download Assets</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button onClick={handleDownloadZip} className="col-span-1 sm:col-span-2 lg:col-span-4 bg-brand-primary text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-transform transform hover:scale-105">
                <ZipIcon className="w-5 h-5"/> Download Package (.zip)
            </button>
            <button onClick={() => handleDownloadText(script, 'script.txt')} className="bg-brand-surface hover:bg-opacity-80 text-brand-text font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <ScriptIcon className="w-5 h-5"/> Script
            </button>
            <button onClick={() => handleDownload(voiceoverUrl, 'voiceover.mp3')} className="bg-brand-surface hover:bg-opacity-80 text-brand-text font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <AudioIcon className="w-5 h-5"/> Voiceover
            </button>
            <button onClick={() => handleDownload(originalVideoUrl, 'original_video.mp4')} className="bg-brand-surface hover:bg-opacity-80 text-brand-text font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <VideoIcon className="w-5 h-5"/> Download Video (Highest Res)
            </button>
            <button onClick={() => handleDownloadText(titles.map(t => t.title).join('\n'), 'titles.txt')} className="bg-brand-surface hover:bg-opacity-80 text-brand-text font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <ScriptIcon className="w-5 h-5"/> Titles
            </button>
        </div>
      </div>
      <div className="text-center pt-6">
        <button onClick={onNewJob} className="text-brand-primary font-semibold hover:underline">
          &larr; Start a New Job
        </button>
      </div>
    </div>
  );
};