'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { StageProps } from '@/types/game.types';
import { MESSAGES, TERMINAL_COMMANDS } from '@/lib/constants';
import { validateTerminalCommand, isValidTerminalCommand } from '@/lib/validation';

export default function Stage1Terminal({ onComplete }: StageProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || isProcessing) return;

    const command = input.trim();
    setInput('');
    setIsProcessing(true);

    // Add command to output
    setOutput((prev) => [...prev, `${MESSAGES.TERMINAL.PROMPT}${command}`]);

    setTimeout(() => {
      if (validateTerminalCommand(command)) {
        // Success!
        setOutput((prev) => [...prev, '✓ System repair initiated...', '✓ Diagnostics complete', '✓ Loading next module...']);

        setTimeout(() => {
          onComplete();
        }, 1500);
      } else if (isValidTerminalCommand(command)) {
        // Valid command but not the right one
        setOutput((prev) => [...prev, `✗ ${command}: Command executed but system still unstable`, `! Try a different approach`]);
        setIsProcessing(false);
      } else {
        // Invalid command
        setOutput((prev) => [...prev, `✗ Unknown command: ${command}`, MESSAGES.TERMINAL.INVALID]);
        setIsProcessing(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center p-6 md:p-12">
      {/* Background overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-br from-[#0a0e27] via-[#0d1736] to-[#0a0e27]"
      />

      {/* Modal Terminal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-4xl bg-[#0d1430] rounded-lg shadow-2xl border border-[#00ff41]/20 overflow-hidden"
      >
        {/* Terminal Header Bar */}
        <div className="bg-[#1a1f3a] px-4 py-3 flex items-center gap-2 border-b border-[#00ff41]/20">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-[#00ff41]/70 text-sm font-mono ml-4">system_diagnostic.terminal</span>
        </div>

        {/* Terminal Content */}
        <div className="p-8 md:p-10">
          {/* Mission Brief */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8 p-6 bg-[#1a1f3a] rounded border-l-4 border-[#00ff41]"
          >
            <h2 className="text-[#00ff41] text-xl font-bold mb-2 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              システム異常検出
            </h2>
            <p className="text-[#00cc33] text-sm leading-relaxed">
              システムに重大なエラーが発生しています。<br />
              <span className="text-[#00ff41] font-semibold">適切なコマンドを入力して、システムを修復してください。</span>
            </p>
          </motion.div>

          {/* Terminal Output */}
          <div className="min-h-[240px] max-h-[360px] overflow-y-auto mb-6 space-y-3 p-6 bg-black/30 rounded font-mono">
            {output.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#00ff41]/50 text-sm"
              >
                Waiting for input...
              </motion.div>
            ) : (
              output.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`text-sm ${
                    line.startsWith('✓') ? 'text-green-400' :
                    line.startsWith('✗') ? 'text-red-400' :
                    line.startsWith('!') ? 'text-yellow-400' :
                    'text-[#00ff41]'
                  }`}
                >
                  {line}
                </motion.div>
              ))
            )}

            {/* Cursor blinking */}
            {!isProcessing && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-[#00ff41] ml-1"
              />
            )}
          </div>

          {/* Terminal Input */}
          <form onSubmit={handleSubmit} className="bg-black/50 rounded p-4 border border-[#00ff41]/30">
            <div className="flex items-center gap-3">
              <span className="text-[#00cc33] font-bold">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isProcessing}
                className="flex-1 bg-transparent border-none outline-none text-[#00ff41] placeholder-[#00ff41]/30 uppercase font-mono text-lg"
                placeholder="コマンドを入力..."
                autoFocus
              />
              {isProcessing && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="text-[#00ff41]"
                >
                  ⟳
                </motion.div>
              )}
            </div>
          </form>

          {/* Command Guide */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 p-6 bg-[#1a1f3a]/50 rounded border border-[#00ff41]/10"
          >
            <div className="text-[#00cc33] text-sm mb-3 font-semibold">💡 利用可能なコマンド:</div>
            <div className="flex flex-wrap gap-3">
              {TERMINAL_COMMANDS.VALID.map((cmd) => (
                <span
                  key={cmd}
                  className="px-3 py-1 bg-[#00ff41]/10 text-[#00ff41] rounded text-sm font-mono border border-[#00ff41]/30 hover:bg-[#00ff41]/20 transition-colors"
                >
                  {cmd}
                </span>
              ))}
            </div>
            <div className="mt-3 text-[#00cc33]/70 text-xs">
              ヒント: システムを修復するには、適切な修復コマンドを入力してください
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
