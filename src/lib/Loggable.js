/**
 * @fileoverview Base class for all loggable entities.
 * Provides recursive JSON serialization, immutability support, and
 * the foundation for the structured logging schema.
 *
 * @module Loggable
 * @author quicore
 * @license MIT
 */

/**
 * Base class from which all logging classes inherit.
 * Handles property storage, recursive JSON serialization,
 * and optional immutability (freeze) for audit compliance.
 *
 * @class Loggable
 * @example
 * const log = new Loggable({ key: 'value' });
 * log.toJSON(); // { key: 'value' }
 */
class Loggable {
  /**
   * Creates a new Loggable instance.
   *
   * @param {Object} [props={}] - Initial properties for the log object.
   *   Each key-value pair becomes part of the serializable log payload.
   */
  constructor(props = {}) {
    /** @private */
    this.log = { ...props };
  }

  /**
   * Recursively converts the log object to a plain JavaScript object
   * suitable for JSON serialization. Handles nested Loggable instances
   * and arrays of Loggable objects.
   *
   * @returns {Object} A plain object with all nested Loggable instances resolved.
   *
   * @example
   * const outcome = new Outcome('SUCCESS', 'Completed');
   * const log = new Loggable({ outcome });
   * log.toJSON(); // { outcome: { code: 'SUCCESS', detail: 'Completed' } }
   */
  toJSON() {
    const result = {};
    for (const key in this.log) {
      const value = this.log[key];

      // Skip null/undefined — keeps output clean
      if (value === null || value === undefined) {
        continue;
      }

      if (value instanceof Loggable) {
        result[key] = value.toJSON();
      } else if (Array.isArray(value)) {
        const mapped = value.map(item =>
          item instanceof Loggable ? item.toJSON() : item
        );
        // Only include non-empty arrays
        if (mapped.length > 0) {
          result[key] = mapped;
        }
      } else if (value instanceof Date) {
        result[key] = value.toISOString();
      } else {
        result[key] = value;
      }
    }
    return result;
  }

  /**
   * Freezes the log object to prevent further modification.
   * Use this for audit logs that must be immutable after creation.
   *
   * @returns {Loggable} Returns `this` for method chaining.
   *
   * @example
   * const log = new ActivityLog('access', 'read', 'info');
   * log.freeze(); // No further modifications allowed
   */
  freeze() {
    Object.freeze(this.log);
    return this;
  }

  /**
   * Returns whether this log entry has been frozen (immutable).
   *
   * @returns {boolean} True if the log object is frozen.
   */
  get isFrozen() {
    return Object.isFrozen(this.log);
  }

  /**
   * Serializes the log to a JSON string.
   * Convenience wrapper around `JSON.stringify(this.toJSON())`.
   *
   * @param {number} [indent=0] - Number of spaces for pretty-printing (0 = compact).
   * @returns {string} JSON string representation.
   */
  toString(indent = 0) {
    return JSON.stringify(this.toJSON(), null, indent);
  }
}

export { Loggable };
