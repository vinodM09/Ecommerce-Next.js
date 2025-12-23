"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type SnackbarType = 'success' | 'error' | 'info' | 'warning';

interface SnackbarContextType {
    showSnackbar: (message: string, type?: SnackbarType) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export function useSnackbar() {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error('useSnackbar must be used within SnackbarProvider');
    }
    return context;
}

interface SnackbarState {
    isOpen: boolean;
    message: string;
    type: SnackbarType;
}

export function SnackbarProvider({ children }: { children: ReactNode }) {
    const [snackbar, setSnackbar] = useState<SnackbarState>({
        isOpen: false,
        message: '',
        type: 'success',
    });

    const showSnackbar = useCallback((message: string, type: SnackbarType = 'success') => {
        setSnackbar({ isOpen: true, message, type });

        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            setSnackbar((prev) => ({ ...prev, isOpen: false }));
        }, 3000);
    }, []);

    const getTypeStyles = () => {
        switch (snackbar.type) {
            case 'success':
                return 'border-lime-400 bg-lime-50/95';
            case 'error':
                return 'border-red-400 bg-red-50/95';
            case 'info':
                return 'border-blue-400 bg-blue-50/95';
            case 'warning':
                return 'border-amber-400 bg-amber-50/95';
            default:
                return 'border-lime-400 bg-lime-50/95';
        }
    };

    const getIcon = () => {
        switch (snackbar.type) {
            case 'success':
                return (
                    <svg className="w-5 h-5 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                );
            case 'error':
                return (
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                );
            case 'info':
                return (
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                );
            case 'warning':
                return (
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                );
        }
    };

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}

            {/* Snackbar */}
            {snackbar.isOpen && (
                <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up px-4 max-w-[90vw] md:max-w-none">
                    <div className={`glass rounded-lg md:rounded-xl px-4 md:px-6 py-2 md:py-4 shadow-2xl border-2 ${getTypeStyles()} backdrop-blur-md`}>
                        <div className="flex items-center gap-2 md:gap-3 whitespace-nowrap">
                            <div className="flex-shrink-0">
                                {getIcon()}
                            </div>
                            <p className="text-gray-900 font-medium text-sm md:text-base truncate">{snackbar.message}</p>
                        </div>
                    </div>
                </div>
            )}
        </SnackbarContext.Provider>
    );
}
