/**
 * @fileoverview Activity outcome model for structured activity logs.
 * Represents the result of an operation with standardized codes.
 *
 * @module Outcome
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents the outcome/result of an activity.
 * Use {@link OutcomeCode} constants for standardized classification.
 *
 * @class Outcome
 * @extends Loggable
 *
 * @example
 * import { Outcome, OutcomeCode } from '@quicore/loggable';
 *
 * const outcome = new Outcome(OutcomeCode.FAILURE, 'Connection refused');
 */
class Outcome extends Loggable {
  /**
   * @param {string} [code=''] - Result code. Use {@link OutcomeCode} enum values.
   * @param {string} [detail=''] - Human-readable description of the outcome.
   */
  constructor(code = '', detail = '') {
    super({ code, detail });
  }

  /** @type {string} - Outcome code (SUCCESS, FAILURE, DENIED, TIMEOUT, etc.) */
  get code() { return this.log.code; }
  set code(code) { this.log.code = code; }

  /** @type {string} - Detailed description of the outcome */
  get detail() { return this.log.detail; }
  set detail(detail) { this.log.detail = detail; }
}

export { Outcome };
