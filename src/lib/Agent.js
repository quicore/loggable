/**
 * @fileoverview Agent model for structured activity logs.
 * Represents the actor (user + network context) that initiated an activity.
 *
 * @module Agent
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';
import { User } from './User.js';
import { Network } from './Network.js';

/**
 * Represents the actor/agent that performed an activity.
 * Combines user identity with network context and session information.
 *
 * @class Agent
 * @extends Loggable
 *
 * @example
 * import { Agent, User, Network, UserType } from '@quicore/loggable';
 *
 * const user = new User('usr-42', UserType.HUMAN);
 * const network = new Network('192.168.1.100', 'workstation.corp');
 * const agent = new Agent(user, network);
 * agent.session = 'sess-abc123';
 * agent.requestor = true;
 */
class Agent extends Loggable {
  /**
   * @param {User|null} [user=null] - User identity associated with this agent.
   * @param {Network|null} [network=null] - Network context for this agent.
   */
  constructor(user = null, network = null) {
    const props = {};
    if (user instanceof User) props.user = user;
    if (network instanceof Network) props.network = network;
    super(props);
  }

  /** @type {User} - User identity */
  get user() { return this.log.user; }
  set user(user) {
    if (user instanceof User) {
      this.log.user = user;
    } else {
      throw new Error('Invalid User instance');
    }
  }

  /** @type {Network} - Network context */
  get network() { return this.log.network; }
  set network(network) {
    if (network instanceof Network) {
      this.log.network = network;
    } else {
      throw new Error('Invalid Network instance');
    }
  }

  /** @type {Object} - Authorization context (token claims, scopes, policies) */
  get authorization() { return this.log.authorization; }
  set authorization(authorization) { this.log.authorization = authorization; }

  /** @type {boolean} - Whether this agent initiated the request */
  get requestor() { return this.log.requestor; }
  set requestor(requestor) { this.log.requestor = requestor; }

  /** @type {string} - Session identifier for this agent */
  get session() { return this.log.session; }
  set session(session) { this.log.session = session; }
}

export { Agent };
