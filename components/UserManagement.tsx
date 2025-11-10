import React from 'react';
import { User } from '../types';

// Mock data for demonstration purposes
const MOCK_USERS: User[] = [
    { id: '1', email: 'user@example.com', role: 'user' },
    { id: '2', email: 'admin@example.com', role: 'admin' },
    { id: '3', email: 'another.user@example.com', role: 'user' },
];

export const UserManagement: React.FC = () => {
    
    const handleEdit = (userId: string) => {
        alert(`Would open an edit modal for user ${userId}`);
    };

    const handleDelete = (userId: string) => {
        if (confirm(`Are you sure you want to delete user ${userId}?`)) {
            alert(`User ${userId} would be deleted now.`);
        }
    };

    return (
        <div className="p-6 bg-brand-bg rounded-lg">
            <h3 className="text-xl font-bold text-brand-secondary mb-4">Manage Users</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-brand-primary/20 text-brand-subtle">
                        <tr>
                            <th className="p-3">Email</th>
                            <th className="p-3">Role</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_USERS.map(user => (
                            <tr key={user.id} className="border-b border-brand-surface hover:bg-brand-surface/50">
                                <td className="p-3 font-medium text-brand-text">{user.email}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                        user.role === 'admin' 
                                        ? 'bg-brand-secondary/20 text-brand-secondary' 
                                        : 'bg-brand-subtle/20 text-brand-subtle'
                                    }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-3 text-right space-x-2">
                                    <button onClick={() => handleEdit(user.id)} className="font-semibold text-brand-primary hover:underline">Edit</button>
                                    <button onClick={() => handleDelete(user.id)} className="font-semibold text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
