"use client";

import React from 'react';
import { MadeWithDyad } from "@/components/made-with-dyad";
import RecorderPreview from '@/components/Recorder/RecorderPreview';
import RecorderControls from '@/components/Recorder/RecorderControls';
import RecorderSettings from '@/components/Recorder/RecorderSettings';
import { useRecorder } from '@/hooks/useRecorder';
import { MonitorPlay, History, LayoutGrid, Info } from 'lucide-react';

const Index = () => {
  const {
    isRecording,
    isPaused,
    stream,
    duration,
    quality,
    setQuality,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
  } = useRecorder();

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Sidebar Navigation (Windows Style) */}
      <div className="fixed left-0 top-0 bottom-0 w-16 md:w-64 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 z-50 hidden sm:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <MonitorPlay className="text-white" size={20} />
          </div>
          <span className="font-bold text-lg tracking-tight hidden md:block">Dyad Capture</span>
        </div>
        
        <nav className="flex-1 px-3 space-y-1 mt-4">
          <div className="flex items-center gap-3 px-3 py-2.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl font-medium cursor-pointer">
            <LayoutGrid size={20} />
            <span className="hidden md:block">Dashboard</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium cursor-pointer transition-colors">
            <History size={20} />
            <span className="hidden md:block">Library</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium cursor-pointer transition-colors">
            <Info size={20} />
            <span className="hidden md:block">Help</span>
          </div>
        </nav>

        <div className="p-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-4 rounded-2xl text-white hidden md:block">
            <p className="text-xs font-bold opacity-80 uppercase tracking-wider mb-1">Pro Feature</p>
            <p className="text-sm font-medium mb-3">Cloud Sync is active</p>
            <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
              <div className="bg-white h-full w-3/4" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="sm:ml-16 md:ml-64 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Screen Recorder</h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-md">
              Capture your screen in high definition with professional controls and instant export.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            System Ready
          </div>
        </header>

        <div className="space-y-8">
          {/* Preview Section */}
          <section className="space-y-4">
            <RecorderPreview stream={stream} isRecording={isRecording} />
            <RecorderControls 
              isRecording={isRecording}
              isPaused={isPaused}
              duration={duration}
              onStart={startRecording}
              onPause={pauseRecording}
              onResume={resumeRecording}
              onStop={stopRecording}
            />
          </section>

          {/* Settings Section */}
          <section className="pt-4">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-lg font-bold">Recording Configuration</h2>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800 ml-2" />
            </div>
            <RecorderSettings quality={quality} onQualityChange={setQuality} />
          </section>
        </div>

        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 opacity-60">
          <p className="text-sm">© 2024 Dyad Capture Open Source. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-500 transition-colors">GitHub</a>
          </div>
        </footer>
      </main>

      <MadeWithDyad />
    </div>
  );
};

export default Index;