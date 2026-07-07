/**
 * @fileoverview Event source model for structured activity logs.
 * Identifies the application, service, or system that generated the log.
 *
 * @module EventSource
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents the origin/source of a log event.
 * Maps the producing application, service, or infrastructure component.
 *
 * @class EventSource
 * @extends Loggable
 *
 * @example
 * import { EventSource } from '@quicore/loggable';
 *
 * const source = new EventSource('application');
 * source.name = 'auth-service';
 * source.version = '2.4.1';
 * source.vendor = 'quicore';
 * source.category = 'identity';
 */
class EventSource extends Loggable {
  /**
   * @param {string} [type=''] - Source type (application, system, security, infrastructure).
   */
  constructor(type = '') {
    super({ type });
  }

  /** @type {string} - Source type classification */
  get type() { return this.log.type; }
  set type(type) { this.log.type = type; }

  /** @type {string} - Service or application name */
  get name() { return this.log.name; }
  set name(name) { this.log.name = name; }

  /** @type {string} - Version of the source system */
  get version() { return this.log.version; }
  set version(version) { this.log.version = version; }

  /** @type {string} - Vendor or organization that owns the source */
  get vendor() { return this.log.vendor; }
  set vendor(vendor) { this.log.vendor = vendor; }

  /** @type {string} - Category/domain of the source */
  get category() { return this.log.category; }
  set category(category) { this.log.category = category; }
}

export { EventSource };
