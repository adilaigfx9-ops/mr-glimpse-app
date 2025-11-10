import React from 'react';
import { HistoryItem } from '../types';
import { ScriptIcon } from './icons';

interface HistoryScreenProps {
  history: HistoryItem[];
  onSelectJob: (jobId: string) => void;
}

const StatusBadge: React.FC<{ status: HistoryItem['status'] }> = ({ status }) => {
    const baseClasses = "px-2.5 py-0.5 text-xs font-medium rounded-full";
    if (status === 'Completed') {
        return <span className={`${baseClasses} bg-green-500/20 text-green-300`}>Completed</span>;
    }
    if (status === 'Failed') {
        return <span className={`${baseClasses} bg-red-500/20 text-red-300`}>Failed</span>;
    }
    return <span className={`${baseClasses} bg-yellow-500/20 text-yellow-300`}>In Progress</span>;
}


export const HistoryScreen: React.FC<HistoryScreenProps> = ({ history, onSelectJob }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-brand-text mb-6">Generation History</h2>
      
      {history.length === 0 ? (
        <div className="text-center py-12">
            <ScriptIcon className="w-12 h-12 mx-auto text-brand-subtle/50 mb-4"/>
            <h3 className="text-lg font-semibold text-brand-text">No History Yet</h3>
            <p className="text-brand-subtle">Your generated video packages will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
            {history.map(item => (
                <div key={item.id} className="bg-brand-bg/50 p-4 rounded-lg flex items-center justify-between hover:bg-brand-bg transition-colors duration-200">
                    <div className="flex-grow">
                        <p className="font-semibold text-brand-text">{item.outputName}</p>
                        <p className="text-sm text-brand-subtle">
                            {new Date(item.createdAt).toLocaleString()}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <StatusBadge status={item.status} />
                        <button 
                            onClick={() => onSelectJob(item.id)}
                            className="text-sm font-semibold text-brand-primary hover:underline"
                        >
                            View Details
                        </button>
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};