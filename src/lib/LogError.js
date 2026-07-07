/**
 * @fileoverview Error/exception model for structured activity logs.
 * Captures stack traces, error codes, and categorization for debugging.
 *
 * @module LogError
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents an error or exception associated with an activity.
 * Provides structured capture of error context for debugging and alerting.
 *
 * Aligned with OpenTelemetry exception semantic conventions and
 * Elastic Common Schema (ECS) error fields.
 *
 * @class LogError
 * @extends Loggable
 *
 * @example
 * import { LogError } from '@quicore/loggable';
 *
 * // From a caught exception
 * try {
 *   await db.query(sql);
 * } catch (err) {
 *   const logError = LogError.fromError(err);
 *   logError.code = 'DB_CONNECTION_FAILED';
 *   log.error = logError;
 * }
 *
 * @example
 * // Manual construction
 * const error = new LogError('TypeError', 'Cannot read property "id" of null');
 * error.stackTrace = new Error().stack;
 * error.code = 'NULL_REFERENCE';
 * error.severity = 'error';
 */
class LogError extends Loggable {
  /**
   * @param {string} [type=''] - Error type/class name (TypeError, RangeError, custom names).
   * @param {string} [message=''] - Human-readable error message.
   */
  constructor(type = '', message = '') {
    super({ type, message });
  }

  /**
   * Creates a LogError instance from a native Error object.
   * Extracts type (constructor name), message, and stack trace automatically.
   *
   * @static
   * @param {Error} err - Native Error or Error subclass instance.
   * @returns {LogError} A populated LogError instance.
   *
   * @example
   * try { riskyOp(); } catch (e) {
   *   const logError = LogError.fromError(e);
   * }
   */
  static fromError(err) {
    if (!(err instanceof Error)) {
      return new LogError('UnknownError', String(err));
    }
    const instance = new LogError(err.constructor.name || err.name || 'Error', err.message);
    instance.stackTrace = err.stack || '';
    if (err.code) instance.code = err.code;
    if (err.cause) instance.cause = String(err.cause);
    return instance;
  }

  /** @type {string} - Error type/class name (e.g., 'TypeError', 'ValidationError') */
  get type() { return this.log.type; }
  set type(type) { this.log.type = type; }

  /** @type {string} - Human-readable error message */
  get message() { return this.log.message; }
  set message(message) { this.log.message = message; }

  /** @type {string} - Full stack trace string */
  get stackTrace() { return this.log.stackTrace; }
  set stackTrace(stackTrace) { this.log.stackTrace = stackTrace; }

  /** @type {string} - Application-specific error code (e.g., 'ECONNREFUSED', 'AUTH_EXPIRED') */
  get code() { return this.log.code; }
  set code(code) { this.log.code = code; }

  /** @type {string} - Upstream cause description (from Error.cause) */
  get cause() { return this.log.cause; }
  set cause(cause) { this.log.cause = cause; }

  /** @type {string} - Module or component where the error originated */
  get module() { return this.log.module; }
  set module(module) { this.log.module = module; }

  /** @type {number} - Line number where the error occurred */
  get line() { return this.log.line; }
  set line(line) { this.log.line = line; }

  /** @type {string} - File path where the error occurred */
  get file() { return this.log.file; }
  set file(file) { this.log.file = file; }

  /** @type {string} - Function/method name where the error occurred */
  get function() { return this.log.function; }
  set function(fn) { this.log.function = fn; }
}

export { LogError };
