"use client";

import { useState, useRef, useCallback } from 'react';
import { showSuccess, showError } from '@/utils/toast';

export type RecordingQuality = 'HD' | 'FHD' | '4K' | '8K';

const QUALITY_CONSTRAINTS: Record<RecordingQuality, { width: number; height: number; frameRate: number }> = {
  'HD': { width: 1280, height: 720, frameRate: 30 },
  'FHD': { width: 1920, height: 1080, frameRate: 60 },
  '4K': { width: 3840, height: 2160, frameRate: 60 },
  '8K': { width: 7680, height: 4320, frameRate: 60 },
};

export const useRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [duration, setDuration] = useState(0);
  const [quality, setQuality] = useState<RecordingQuality>('FHD');
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startRecording = async () => {
    try {
      const constraints = QUALITY_CONSTRAINTS[quality];
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          width: { ideal: constraints.width },
          height: { ideal: constraints.height },
          frameRate: { ideal: constraints.frameRate },
        },
        audio: true,
      });

      setStream(displayStream);
      const recorder = new MediaRecorder(displayStream, {
        mimeType: 'video/webm;codecs=vp9',
      });

      mediaRecorderRef.current = recorder;
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `recording-${new Date().toISOString()}.webm`;
        a.click();
        URL.revokeObjectURL(url);
        
        displayStream.getTracks().forEach(track => track.stop());
        setStream(null);
        setIsRecording(false);
        setIsPaused(false);
        setDuration(0);
        showSuccess("Recording saved successfully!");
      };

      recorder.start(1000);
      setIsRecording(true);
      startTimer();
      showSuccess("Recording started");
    } catch (err) {
      showError("Failed to start recording. Please check permissions.");
      console.error(err);
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      stopTimer();
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
      startTimer();
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      stopTimer();
    }
  };

  return {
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
  };
};