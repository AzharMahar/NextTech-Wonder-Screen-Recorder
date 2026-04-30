"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, Square, Circle, Settings2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecorderControlsProps {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

const formatTime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs > 0 ? hrs.toString().padStart(2, '0') + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const RecorderControls = ({
  isRecording,
  isPaused,
  duration,
  onStart,
  onPause,
  onResume,
  onStop,
}: RecorderControlsProps) => {
  return (
    <div className="flex items-center justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
      <div className="flex items-center space-x-4">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Duration</span>
          <span className={cn(
            "text-2xl font-mono font-bold tabular-nums",
            isRecording ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
          )}>
            {formatTime(duration)}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {!isRecording ? (
          <Button 
            onClick={onStart}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 h-12 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
          >
            <Circle className="fill-current" size={18} />
            Start Recording
          </Button>
        ) : (
          <>
            {isPaused ? (
              <Button 
                variant="outline"
                onClick={onResume}
                className="rounded-full w-12 h-12 p-0 border-slate-200 dark:border-slate-700"
              >
                <Play size={20} className="fill-current" />
              </Button>
            ) : (
              <Button 
                variant="outline"
                onClick={onPause}
                className="rounded-full w-12 h-12 p-0 border-slate-200 dark:border-slate-700"
              >
                <Pause size={20} className="fill-current" />
              </Button>
            )}
            <Button 
              variant="destructive"
              onClick={onStop}
              className="rounded-full px-6 h-12 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <Square size={18} className="fill-current" />
              Stop
            </Button>
          </>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" className="rounded-full text-slate-400 hover:text-slate-600">
          <Settings2 size={20} />
        </Button>
      </div>
    </div>
  );
};

export default RecorderControls;