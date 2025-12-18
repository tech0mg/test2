/**
 * Validation Logic for Game Stages
 */

import { TERMINAL_COMMANDS } from './constants';

/**
 * Validate terminal command input
 */
export function validateTerminalCommand(command: string): boolean {
  const normalized = command.trim().toUpperCase();
  return normalized === TERMINAL_COMMANDS.SUCCESS_COMMAND;
}

/**
 * Check if terminal command is valid (but not necessarily the success command)
 */
export function isValidTerminalCommand(command: string): boolean {
  const normalized = command.trim().toUpperCase();
  return TERMINAL_COMMANDS.VALID.includes(normalized);
}
