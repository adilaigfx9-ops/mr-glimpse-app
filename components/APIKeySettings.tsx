import React, { useState } from 'react';

export const APIKeySettings: React.FC = () => {
    const [geminiKey, setGeminiKey] = useState('');
    const [nanoBananaKey, setNanoBananaKey] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!geminiKey && !nanoBananaKey) {
            setSaveMessage('Please enter at least one key to update.');
            setTimeout(() => setSaveMessage(''), 3000);
            return;
        }

        setIsSaving(true);
        setSaveMessage('');

        // Simulate a call to a secure backend endpoint
        setTimeout(() => {
            console.log("SIMULATING SAVE: Keys would be sent to the backend for secure storage.");
            
            setIsSaving(false);
            setSaveMessage('API keys saved successfully!');
            setGeminiKey('');
            setNanoBananaKey('');

            // Hide the success message after 3 seconds
            setTimeout(() => setSaveMessage(''), 3000);
        }, 1500);
    };

    return (
        <div className="p-6 bg-brand-bg rounded-lg">
            <h3 className="text-xl font-bold text-brand-secondary mb-4">Manage API Keys</h3>
            <p className="text-brand-subtle text-sm mb-6">
                Update the API keys for the services used by the application. Changes will be applied server-side.
                Existing keys are not shown for security.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="geminiKey" className="block text-sm font-medium text-brand-subtle mb-2">
                        Google AI Studio API Key (Gemini)
                    </label>
                    <input
                        type="password"
                        id="geminiKey"
                        value={geminiKey}
                        onChange={(e) => setGeminiKey(e.target.value)}
                        placeholder="Enter new key to update"
                        className="w-full bg-brand-surface border border-brand-primary/30 rounded-lg px-4 py-3 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary"
                        disabled={isSaving}
                    />
                </div>
                <div>
                    <label htmlFor="nanoBananaKey" className="block text-sm font-medium text-brand-subtle mb-2">
                        Nano Banana API Key (Thumbnails)
                    </label>
                    <input
                        type="password"
                        id="nanoBananaKey"
                        value={nanoBananaKey}
                        onChange={(e) => setNanoBananaKey(e.target.value)}
                        placeholder="Enter new key to update"
                        className="w-full bg-brand-surface border border-brand-primary/30 rounded-lg px-4 py-3 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary"
                        disabled={isSaving}
                    />
                </div>
                <div className="flex items-center justify-end gap-4">
                    {saveMessage && (
                         <span className={`text-sm ${saveMessage.includes('successfully') ? 'text-green-400' : 'text-yellow-400'}`}>
                            {saveMessage}
                        </span>
                    )}
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="bg-brand-primary hover:bg-opacity-90 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 w-32 text-center disabled:bg-brand-subtle"
                    >
                        {isSaving ? (
                            <svg className="animate-spin mx-auto h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : 'Save Keys'}
                    </button>
                </div>
            </form>
        </div>
    );
};
