import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

interface VoiceButtonProps {
  onResult: (text: string) => void;
  label?: string;
  size?: 'md' | 'lg';
  className?: string;
}

export function VoiceButton({ onResult, label = 'Tap to speak', size = 'lg', className }: VoiceButtonProps) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const finalTextRef = useRef('');

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setSupported(false);
      return;
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-IN';
    rec.onresult = (e: any) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) {
          finalTextRef.current += e.results[i][0].transcript;
        } else {
          interim += e.results[i][0].transcript;
        }
      }
    };
    rec.onend = () => {
      if (finalTextRef.current.trim()) {
        onResult(finalTextRef.current.trim());
      }
      setListening(false);
    };
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    return () => {
      try { rec.abort(); } catch { /* ignore */ }
    };
  }, [onResult]);

  const toggle = () => {
    if (!supported || !recognitionRef.current) {
      onResult('__voice_unsupported__');
      return;
    }
    if (listening) {
      recognitionRef.current.stop();
    } else {
      finalTextRef.current = '';
      recognitionRef.current.start();
      setListening(true);
    }
  };

  const dimensions = size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';
  const iconSize = size === 'lg' ? 32 : 24;

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <button
        onClick={toggle}
        className={cn(
          'tap focus-ring relative rounded-full flex items-center justify-center transition-all',
          dimensions,
          listening
            ? 'bg-terracotta-400 text-white shadow-warm'
            : 'bg-terracotta-50 text-terracotta-400 hover:bg-terracotta-100 border-2 border-terracotta-200'
        )}
        aria-label={listening ? 'Stop listening' : label}
      >
        {listening && (
          <>
            <span className="absolute inset-0 rounded-full bg-terracotta-400 animate-pulse-ring" />
            <span className="absolute inset-0 rounded-full bg-terracotta-300 animate-pulse-ring" style={{ animationDelay: '0.4s' }} />
          </>
        )}
        <Icon name={listening ? 'MessageCircle' : 'Phone'} size={iconSize} className="relative z-10" />
      </button>
      {label && (
        <span className="text-sm text-charcoal-100 font-medium">
          {listening ? 'Listening…' : supported ? label : 'Voice not available — type below'}
        </span>
      )}
    </div>
  );
}
