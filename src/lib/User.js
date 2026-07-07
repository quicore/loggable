/**
 * @fileoverview User identity model for structured activity logs.
 * Captures who performed an action — human, service, or system identity.
 *
 * @module User
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents a user or identity that initiated or is associated with an activity.
 * Supports human users, service accounts, and system-level identities.
 *
 * @class User
 * @extends Loggable
 *
 * @example
 * import { User, UserType } from '@quicore/loggable';
 *
 * const user = new User('usr-42', UserType.HUMAN);
 * user.name = 'Jane Doe';
 * user.email = 'jane@example.com';
 * user.roles = ['admin', 'reviewer'];
 * user.groups = ['engineering'];
 */
class User extends Loggable {
  /**
   * @param {string} [uid=''] - Unique user identifier (e.g., UUID, username, service account ID).
   * @param {string} [type=''] - User type classification. Use {@link UserType} constants.
   */
  constructor(uid = '', type = '') {
    super({
      uid,
      type,
      roles: [],
      groups: [],
    });
  }

  /** @type {string} - Unique user identifier */
  get uid() { return this.log.uid; }
  set uid(uid) { this.log.uid = uid; }

  /** @type {string} - User type (human, service, admin, system, external) */
  get type() { return this.log.type; }
  set type(type) { this.log.type = type; }

  /** @type {string} - Namespace/realm the user belongs to (e.g., LDAP domain, tenant) */
  get namespace() { return this.log.namespace; }
  set namespace(namespace) { this.log.namespace = namespace; }

  /** @type {string} - Display name */
  get name() { return this.log.name; }
  set name(name) { this.log.name = name; }

  /** @type {string} - Email address */
  get email() { return this.log.email; }
  set email(email) { this.log.email = email; }

  /** @type {string[]} - Assigned roles (RBAC) */
  get roles() { return this.log.roles; }
  set roles(roles) { this.log.roles = roles; }

  /** @type {string[]} - Group memberships */
  get groups() { return this.log.groups; }
  set groups(groups) { this.log.groups = groups; }
}

export { User };
