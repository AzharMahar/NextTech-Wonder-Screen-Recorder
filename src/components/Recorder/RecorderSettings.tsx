"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RecordingQuality } from '@/hooks/useRecorder';
import { Keyboard, Video, FolderOpen } from 'lucide-react';

interface RecorderSettingsProps {
  quality: RecordingQuality;
  onQualityChange: (val: RecordingQuality) => void;
}

const RecorderSettings = ({ quality, onQualityChange }: RecorderSettingsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Video size={16} className="text-blue-500" />
            Video Quality
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={quality} onValueChange={(v) => onQualityChange(v as RecordingQuality)}>
            <SelectTrigger className="w-full bg-white dark:bg-slate-950">
              <SelectValue placeholder="Select quality" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="HD">HD (720p @ 30fps)</SelectItem>
              <SelectItem value="FHD">Full HD (1080p @ 60fps)</SelectItem>
              <SelectItem value="4K">Ultra HD (4K @ 60fps)</SelectItem>
              <SelectItem value="8K">Extreme (8K @ 60fps)</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-[10px] text-slate-500 mt-2">Higher quality requires more processing power.</p>
        </CardContent>
      </Card>

      <Card className="bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <FolderOpen size={16} className="text-amber-500" />
            Save Location
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-2 bg-slate-100 dark:bg-slate-800 rounded-md text-xs text-slate-600 dark:text-slate-400">
            <span className="truncate">Downloads/Recordings/</span>
            <span className="text-blue-500 cursor-pointer hover:underline font-medium">Change</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Browser default download path is used.</p>
        </CardContent>
      </Card>

      <Card className="bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Keyboard size={16} className="text-emerald-500" />
            Shortcuts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Start/Stop</span>
            <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600">Alt + R</kbd>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Pause/Resume</span>
            <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600">Alt + P</kbd>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecorderSettings;