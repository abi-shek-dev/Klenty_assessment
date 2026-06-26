import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import CommandPalette from '@/components/modals/CommandPalette';
import TaskFormModal from '@/components/modals/TaskFormModal';
import { useTaskContext } from '@/context/TaskContext';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

const AppLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const { createTask } = useTaskContext();

  useKeyboardShortcuts([
    { key: 'k', ctrl: true, handler: () => setCommandOpen(true) },
    { key: 'n', ctrl: true, handler: () => setCreateOpen(true) },
  ]);

  const handleCreate = async (data) => {
    await createTask(data);
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((p) => !p)}
      />

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopNav onCommandOpen={() => setCommandOpen(true)} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <motion.div
            key="layout-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            <Outlet context={{ onCreateTask: () => setCreateOpen(true) }} />
          </motion.div>
        </main>
      </div>

      {/* Global modals */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNewTask={() => setCreateOpen(true)}
      />

      <TaskFormModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreate}
      />
    </div>
  );
};

export default AppLayout;
