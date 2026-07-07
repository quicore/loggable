/**
 * @fileoverview Minimal transport/emitter interface for log delivery.
 * Provides a pluggable abstraction for sending logs to backends (stdout, file, Kafka, HTTP, etc.).
 *
 * @module Emitter
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Abstract base class for log transport/emission.
 * Subclass this to create custom log sinks (e.g., Kafka, HTTP, file, console).
 *
 * @abstract
 * @class Emitter
 *
 * @example
 * import { Emitter } from '@quicore/loggable';
 *
 * class ConsoleEmitter extends Emitter {
 *   emit(activityLog) {
 *     console.log(JSON.stringify(activityLog.toJSON()));
 *   }
 * }
 *
 * @example
 * // HTTP transport
 * class HttpEmitter extends Emitter {
 *   constructor(endpoint) {
 *     super();
 *     this.endpoint = endpoint;
 *     this.batch = [];
 *     this.batchSize = 100;
 *   }
 *
 *   emit(activityLog) {
 *     this.batch.push(activityLog.toJSON());
 *     if (this.batch.length >= this.batchSize) this.flush();
 *   }
 *
 *   async flush() {
 *     const payload = [...this.batch];
 *     this.batch = [];
 *     await fetch(this.endpoint, {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify(payload),
 *     });
 *   }
 * }
 */
class Emitter {
  /**
   * Emits a single log entry to the transport backend.
   * Subclasses MUST override this method.
   *
   * @abstract
   * @param {Loggable} loggable - A Loggable instance (typically ActivityLog) to emit.
   * @throws {Error} If not overridden by a subclass.
   */
  emit(loggable) {
    throw new Error('Emitter.emit() must be implemented by subclass');
  }

  /**
   * Flushes any buffered log entries. Override for batching transports.
   * Default implementation is a no-op.
   *
   * @returns {Promise<void>}
   */
  async flush() {
    // No-op by default — override for batching implementations
  }

  /**
   * Gracefully shuts down the emitter, flushing any remaining logs.
   * Override for transports that hold connections or buffers.
   *
   * @returns {Promise<void>}
   */
  async close() {
    await this.flush();
  }
}

/**
 * Built-in console emitter — writes JSON logs to stdout.
 * Suitable for development, containerized environments (Docker/K8s),
 * and stdout-based log collection (Fluentd, Vector, CloudWatch agent).
 *
 * @class ConsoleEmitter
 * @extends Emitter
 *
 * @example
 * import { ConsoleEmitter, ActivityLog, Severity } from '@quicore/loggable';
 *
 * const emitter = new ConsoleEmitter();
 * const log = new ActivityLog('access', 'read', Severity.INFO);
 * emitter.emit(log);
 * // → {"type":"access","action":"read","severity":"info",...}
 */
class ConsoleEmitter extends Emitter {
  /**
   * @param {Object} [options={}] - Emitter configuration.
   * @param {boolean} [options.pretty=false] - Whether to pretty-print JSON output.
   * @param {Function} [options.writer=console.log] - Output function (defaults to console.log).
   */
  constructor(options = {}) {
    super();
    this.pretty = options.pretty || false;
    this.writer = options.writer || console.log;
  }

  /**
   * Writes a log entry to the console as JSON.
   *
   * @param {Loggable} loggable - Loggable instance to emit.
   */
  emit(loggable) {
    const json = loggable instanceof Loggable ? loggable.toJSON() : loggable;
    const output = this.pretty
      ? JSON.stringify(json, null, 2)
      : JSON.stringify(json);
    this.writer(output);
  }
}

export { Emitter, ConsoleEmitter };
