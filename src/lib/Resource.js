/**
 * @fileoverview Resource/target model for structured activity logs.
 * Represents the object or entity that was acted upon.
 *
 * @module Resource
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents the target resource of an activity — the thing being accessed,
 * modified, created, or deleted.
 *
 * @class Resource
 * @extends Loggable
 *
 * @example
 * import { Resource } from '@quicore/loggable';
 *
 * const resource = new Resource('database', 'patients_table');
 * resource.id = 'tbl-001';
 * resource.path = '/db/production/patients';
 * resource.owner = 'data-team';
 * resource.permissions = 'rw-r-----';
 */
class Resource extends Loggable {
  /**
   * @param {string} [type=''] - Resource type (file, database, api, queue, bucket, etc.).
   * @param {string} [name=''] - Resource name or identifier.
   */
  constructor(type = '', name = '') {
    super({ type, name });
  }

  /** @type {string} - Resource type classification */
  get type() { return this.log.type; }
  set type(type) { this.log.type = type; }

  /** @type {string} - Resource name */
  get name() { return this.log.name; }
  set name(name) { this.log.name = name; }

  /** @type {string} - Unique resource identifier */
  get id() { return this.log.id; }
  set id(id) { this.log.id = id; }

  /** @type {string} - Resource path or URI */
  get path() { return this.log.path; }
  set path(path) { this.log.path = path; }

  /** @type {string} - Resource owner (user, team, or service) */
  get owner() { return this.log.owner; }
  set owner(owner) { this.log.owner = owner; }

  /** @type {string} - Permission string or ACL representation */
  get permissions() { return this.log.permissions; }
  set permissions(permissions) { this.log.permissions = permissions; }

  /** @type {number} - Resource size in bytes */
  get size() { return this.log.size; }
  set size(size) { this.log.size = size; }

  /** @type {string} - Content hash (SHA-256, MD5, etc.) for integrity verification */
  get hash() { return this.log.hash; }
  set hash(hash) { this.log.hash = hash; }

  /** @type {string} - Resource version or ETag */
  get version() { return this.log.version; }
  set version(version) { this.log.version = version; }
}

export { Resource };
