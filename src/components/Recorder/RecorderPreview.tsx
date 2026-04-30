"use client";

import React, { useEffect, useRef } from 'react';
import { Monitor } from 'lucide-react';

interface RecorderPreviewProps {
  stream: MediaStream | null;
  isRecording: boolean;
}

const RecorderPreview = ({ stream, isRecording }: RecorderPreviewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
      {stream ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          className="w-full h-full object-contain"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 space-y-4">
          <div className="p-6 rounded-full bg-slate-800/50 animate-pulse">
            <Monitor size={48} />
          </div>
          <p className="text-lg font-medium">Ready to capture</p>
          <p className="text-sm text-slate-600">Select a screen or window to begin</p>
        </div>
      )}
      
      {isRecording && (
        <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-500/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-red-500/30">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Live</span>
        </div>
      )}
    </div>
  );
};

export default RecorderPreview;