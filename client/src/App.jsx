import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from '@/context/ThemeContext';
import { TaskProvider } from '@/context/TaskContext';
import AppRouter from '@/routes/AppRouter';

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <BrowserRouter>
          <AppRouter />
          <Toaster
            position="top-right"
            gutter={8}
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                fontSize: '13px',
                fontFamily: 'Inter, sans-serif',
                padding: '12px 16px',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              },
              success: {
                iconTheme: { primary: '#10B981', secondary: 'white' },
              },
              error: {
                iconTheme: { primary: '#F43F5E', secondary: 'white' },
              },
              loading: {
                iconTheme: { primary: '#6366F1', secondary: 'rgba(99,102,241,0.2)' },
              },
            }}
          />
        </BrowserRouter>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
