'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { TERMINAL_COMMANDS } from '@/lib/constants';

export default function Terminal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [displayedLines, setDisplayedLines] = useState<{ type: 'command' | 'output'; text: string }[]>([]);
  const [currentChar, setCurrentChar] = useState(0);
  const [currentCmd, setCurrentCmd] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pause' | 'output' | 'done'>('typing');

  useEffect(() => {
    if (!isInView || phase === 'done') return;
    if (currentCmd >= TERMINAL_COMMANDS.length) {
      setPhase('done');
      return;
    }

    const cmd = TERMINAL_COMMANDS[currentCmd];

    if (phase === 'typing') {
      if (currentChar <= cmd.command.length) {
        const timer = setTimeout(() => {
          setCurrentChar((c) => c + 1);
        }, 40);
        return () => clearTimeout(timer);
      }
      // Finished typing command
      setDisplayedLines((prev) => [...prev, { type: 'command', text: cmd.command }]);
      setPhase('pause');
    }

    if (phase === 'pause') {
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, { type: 'output', text: cmd.output }]);
        setPhase('output');
      }, 300);
      return () => clearTimeout(timer);
    }

    if (phase === 'output') {
      const timer = setTimeout(() => {
        setCurrentCmd((c) => c + 1);
        setCurrentChar(0);
        setPhase('typing');
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isInView, currentChar, currentCmd, phase]);

  const currentCmdObj = currentCmd < TERMINAL_COMMANDS.length ? TERMINAL_COMMANDS[currentCmd] : null;
  const typingText = currentCmdObj ? currentCmdObj.command.slice(0, currentChar) : '';

  return (
    <div ref={containerRef} className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1117] shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-2 text-xs text-text-secondary/50">~/hansen</span>
      </div>

      {/* Terminal body */}
      <div className="p-4 font-mono text-sm leading-relaxed">
        {displayedLines.map((line, i) => (
          <div key={i} className={line.type === 'command' ? 'text-text-secondary' : 'text-accent-blue'}>
            {line.type === 'command' ? (
              <span>
                <span className="text-accent-emerald">$</span> {line.text}
              </span>
            ) : (
              <span className="ml-2">→ {line.text}</span>
            )}
          </div>
        ))}
        {/* Currently typing line */}
        {phase === 'typing' && currentCmdObj && (
          <div className="text-text-secondary">
            <span className="text-accent-emerald">$</span> {typingText}
            <span className="animate-pulse">▊</span>
          </div>
        )}
        {phase === 'done' && (
          <div className="text-text-secondary">
            <span className="text-accent-emerald">$</span>{' '}
            <span className="animate-pulse">▊</span>
          </div>
        )}
      </div>
    </div>
  );
}
