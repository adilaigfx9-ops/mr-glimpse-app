import React, { useState, useCallback } from 'react';
import { InputForm } from './components/InputForm';
import { StatusDisplay } from './components/StatusDisplay';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Header } from './components/Header';
import { LoginScreen } from './components/LoginScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { AdminScreen } from './components/AdminScreen';
import {
  WorkflowStep,
  ResultData,
  GeneratedAssets,
  WorkflowStatus,
  User,
  HistoryItem,
  View,
} from './types';
import {
  rewriteScriptAndGenerateAssets,
  generateThumbnail,
  generateVoiceover,
} from './services/geminiService';

// --- MOCK DATA FOR FRONTEND DEMO ---
const MOCK_USER: User = { id: '1', email: 'user@example.com', role: 'user' };
const MOCK_ADMIN_USER: User = { id: '2', email: 'admin@example.com', role: 'admin'};
const MOCK_HISTORY: HistoryItem[] = [
    { id: 'h1', outputName: 'ancient-pyramids-explained', createdAt: '2024-07-21T10:30:00Z', status: 'Completed' },
    { id: 'h2', outputName: 'secrets-of-the-deep-sea', createdAt: '2024-07-20T15:00:00Z', status: 'Completed' },
    { id: 'h3', outputName: 'the-future-of-ai', createdAt: '2024-07-19T11:45:00Z', status: 'Failed' },
];

const MOCK_TRANSCRIPT = `
Today we're diving deep into the secrets of the ancient pyramids. Many people think they were just tombs for pharaohs, but new evidence suggests something more. For centuries, historians have debated their true purpose. Some theories point to astronomical observatories, others to power plants. The precision with which they were built is astounding, even by modern standards. The Great Pyramid of Giza, for example, is aligned almost perfectly with the cardinal directions. How did they achieve this thousands of years ago? The materials used were massive limestone blocks, some weighing up to 80 tons, transported from quarries hundreds of miles away. The construction techniques remain a mystery. We'll explore some of the most compelling theories and uncover what secrets these monumental structures might still hold. So, let's begin our journey back in time.
`;

const App: React.FC = () => {
  const [status, setStatus] = useState<WorkflowStatus>({
    step: WorkflowStep.Idle,
    message: '',
    isLoading: false,
  });
  const [results, setResults] = useState<ResultData | null>(null);
  const [error, setError] = useState<string | null>(null);

  // New state for auth and navigation
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('GENERATOR');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeJob, setActiveJob] = useState<ResultData | null>(null);

  const handleLogin = (email: string, pass: string) => {
    // In a real app, you'd call your PHP backend here
    // Simulate logging in as admin if email contains 'admin'
    if (email.includes('admin')) {
      setCurrentUser(MOCK_ADMIN_USER);
    } else {
      setCurrentUser(MOCK_USER);
    }
    
    setIsLoggedIn(true);
    setHistory(MOCK_HISTORY); // Load user history
    setView('GENERATOR');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setResults(null);
    setActiveJob(null);
    setStatus({ step: WorkflowStep.Idle, message: '', isLoading: false });
  };
  
  const resetToGenerator = () => {
    setResults(null);
    setActiveJob(null);
    setError(null);
    setStatus({ step: WorkflowStep.Idle, message: '', isLoading: false });
    setView('GENERATOR');
  }

  const handleSelectJobFromHistory = (jobId: string) => {
    // In a real app, you'd fetch the full job details from your backend
    // For now, we'll generate mock result data for the selected job.
    const historyItem = MOCK_HISTORY.find(h => h.id === jobId);
    if(historyItem) {
        const mockJobDetails: ResultData = {
            youtubeUrl: 'https://www.youtube.com/watch?v=mock',
            outputName: historyItem.outputName,
            script: MOCK_TRANSCRIPT,
            titles: [{title: 'Top Mock Title', score: 99, thumbnail_text: 'MOCK IT UP'}],
            thumbnails: [{prompt: 'mock prompt', url: 'https://picsum.photos/seed/thumb1/1280/720'}],
            voiceoverUrl: '',
            originalVideoUrl: 'https://picsum.photos/seed/video/1920/1080',
        };
        setActiveJob(mockJobDetails);
    }
  };

  const handleStartWorkflow = useCallback(
    async (youtubeUrl: string, outputName: string) => {
      setStatus({ step: WorkflowStep.Idle, message: '', isLoading: true });
      setError(null);
      setResults(null);
      setActiveJob(null);

      try {
        setStatus({
          step: WorkflowStep.Downloading,
          message: 'Simulating video download & transcription (using mock data)...',
          isLoading: true,
        });
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const transcript = MOCK_TRANSCRIPT;

        setStatus({
          step: WorkflowStep.Rewriting,
          message: 'Rewriting script with Mr Glimpse Success Scale v2.0...',
          isLoading: true,
        });
        const assets: GeneratedAssets = await rewriteScriptAndGenerateAssets(transcript);

        setStatus({
          step: WorkflowStep.Thumbnails,
          message: 'Generating AI thumbnail images...',
          isLoading: true,
        });
        const thumbnailPromises = assets.thumbnails.map((prompt) => generateThumbnail(prompt));
        const thumbnailImages = await Promise.all(thumbnailPromises);

        setStatus({
          step: WorkflowStep.Voiceover,
          message: 'Generating AI voiceover...',
          isLoading: true,
        });
        const voiceoverAudio = await generateVoiceover(assets.voiceover_ssml);

        setStatus({
          step: WorkflowStep.Packaging,
          message: 'Packaging final assets...',
          isLoading: true,
        });
        
        const finalResults: ResultData = {
          youtubeUrl,
          outputName: outputName || 'generated-package',
          script: assets.final_script,
          titles: assets.titles,
          thumbnails: thumbnailImages.map((img, index) => ({
            prompt: assets.thumbnails[index],
            url: img,
          })),
          voiceoverUrl: `data:audio/mp3;base64,${voiceoverAudio}`,
          originalVideoUrl: 'https://picsum.photos/seed/video/1920/1080', 
        };
        setResults(finalResults);
        setStatus({
          step: WorkflowStep.Done,
          message: 'Workflow complete!',
          isLoading: false,
        });
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(`Workflow failed. Please check your API key and try again. Details: ${errorMessage}`);
        setStatus({ step: WorkflowStep.Idle, message: '', isLoading: false });
      }
    },
    []
  );

  const renderContent = () => {
    if (activeJob) {
        return <ResultsDisplay data={activeJob} onNewJob={resetToGenerator} isHistoryView={true} />;
    }

    switch (view) {
        case 'HISTORY':
            return <HistoryScreen history={history} onSelectJob={handleSelectJobFromHistory} />;
        case 'ADMIN':
            return <AdminScreen />;
        case 'GENERATOR':
        default:
            return (
                <>
                {(!results && status.isLoading) && <StatusDisplay status={status} />}

                {error && (
                  <div className="mt-6 p-4 bg-red-900/50 text-red-200 border border-red-700 rounded-lg">
                    <h3 className="font-bold">Error</h3>
                    <p>{error}</p>
                  </div>
                )}
                
                {results && !status.isLoading && <ResultsDisplay data={results} onNewJob={resetToGenerator} />}
                
                {(!results && !status.isLoading) && (
                  <InputForm
                    onStart={handleStartWorkflow}
                    isLoading={status.isLoading}
                  />
                )}
              </>
            );
    }
  }

  if (!isLoggedIn) {
      return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen font-sans antialiased">
      <Header user={currentUser} onLogout={handleLogout} setView={setView} activeView={view} reset={() => { setActiveJob(null); setView('GENERATOR'); }} />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-brand-surface rounded-2xl shadow-2xl shadow-brand-primary/10 overflow-hidden relative">
            <div className="p-6 md:p-8">
                {renderContent()}
            </div>
        </div>
        <footer className="text-center mt-12 text-brand-subtle text-sm">
          <p>
            Built with React, PHP, and the Google Gemini API.
          </p>
          <p className="mt-2 text-xs">
            *Video download and transcription are simulated for this web demo.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;