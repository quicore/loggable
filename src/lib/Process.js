/**
 * @fileoverview Process/service model for structured activity logs.
 * Captures runtime context about the executing process.
 *
 * @module Process
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents process-level context for the activity.
 * Useful for correlating logs to specific service instances, containers, or workers.
 *
 * @class Process
 * @extends Loggable
 *
 * @example
 * import { Process } from '@quicore/loggable';
 *
 * const proc = new Process('auth-worker', process.pid);
 * proc.command = 'node';
 * proc.args = ['src/worker.js', '--port=3000'];
 * proc.workingDirectory = '/app';
 */
class Process extends Loggable {
  /**
   * @param {string} [name=''] - Process or service name.
   * @param {number|null} [pid=null] - Operating system process ID.
   */
  constructor(name = '', pid = null) {
    super({ name, pid, args: [] });
  }

  /** @type {string} - Process or service name */
  get name() { return this.log.name; }
  set name(name) { this.log.name = name; }

  /** @type {number|null} - Process ID */
  get pid() { return this.log.pid; }
  set pid(pid) { this.log.pid = pid; }

  /** @type {number|null} - Parent process ID */
  get ppid() { return this.log.ppid; }
  set ppid(ppid) { this.log.ppid = ppid; }

  /** @type {string} - Command used to start the process */
  get command() { return this.log.command; }
  set command(command) { this.log.command = command; }

  /** @type {string[]} - Command-line arguments */
  get args() { return this.log.args; }
  set args(args) { this.log.args = args; }

  /** @type {string} - Working directory path */
  get workingDirectory() { return this.log.workingDirectory; }
  set workingDirectory(workingDirectory) { this.log.workingDirectory = workingDirectory; }

  /** @type {string} - Path to the executable binary */
  get executable() { return this.log.executable; }
  set executable(executable) { this.log.executable = executable; }

  /** @type {string} - OS-level owner/user running the process */
  get owner() { return this.log.owner; }
  set owner(owner) { this.log.owner = owner; }

  /** @type {Date|string} - Process start time */
  get startTime() { return this.log.startTime; }
  set startTime(startTime) { this.log.startTime = startTime; }
}

export { Process };
