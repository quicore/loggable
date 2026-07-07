/**
 * @fileoverview Flexible key-value detail model for structured activity logs.
 * Provides an escape hatch for custom metadata not covered by other classes.
 *
 * @module Detail
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * A generic key-value pair for attaching arbitrary metadata to a log entry.
 * Use this for domain-specific data that doesn't fit into the standard schema.
 *
 * @class Detail
 * @extends Loggable
 *
 * @example
 * import { Detail } from '@quicore/loggable';
 *
 * const detail = new Detail('patient_count', 42);
 * log.addDetail(detail);
 *
 * // For complex values
 * const meta = new Detail('config', { retries: 3, timeout: 5000 });
 */
class Detail extends Loggable {
  /**
   * @param {string} [type=''] - Key/type name for the detail.
   * @param {*} [value=''] - Value (string, number, boolean, or object).
   */
  constructor(type = '', value = '') {
    super({ type, value });
  }

  /** @type {string} - Detail key/type identifier */
  get type() { return this.log.type; }
  set type(type) { this.log.type = type; }

  /** @type {*} - Detail value (any serializable type) */
  get value() { return this.log.value; }
  set value(value) { this.log.value = value; }
}

export { Detail };
