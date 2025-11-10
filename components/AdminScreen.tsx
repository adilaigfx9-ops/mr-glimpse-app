import React, { useState } from 'react';
import { APIKeySettings } from './APIKeySettings';
import { UserManagement } from './UserManagement';

type AdminTab = 'api-keys' | 'users';

export const AdminScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<AdminTab>('api-keys');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'api-keys':
                return <APIKeySettings />;
            case 'users':
                return <UserManagement />;
            default:
                return null;
        }
    }

    const TabButton: React.FC<{tab: AdminTab, label: string}> = ({ tab, label }) => (
        <button
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-semibold rounded-md transition-colors text-sm ${
                activeTab === tab ? 'bg-brand-primary text-white' : 'text-brand-subtle hover:bg-brand-bg'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div>
            <h2 className="text-2xl font-bold text-brand-text mb-6">Admin Panel</h2>
            <div className="flex items-center gap-2 border-b border-brand-primary/10 mb-6">
                <TabButton tab="api-keys" label="API Key Settings" />
                <TabButton tab="users" label="User Management" />
            </div>
            <div>
                {renderTabContent()}
            </div>
        </div>
    );
};
