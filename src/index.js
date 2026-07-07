/**
 * @fileoverview Main entry point for @quicore/loggable.
 * Re-exports all classes and constants for convenient importing.
 *
 * @module @quicore/loggable
 * @author quicore
 * @license MIT
 *
 * @example
 * import {
 *   ActivityLog, Agent, User, Network, Resource, Outcome, LogError,
 *   Severity, OutcomeCode, ActivityType, UserType, DataClassification,
 *   Emitter, ConsoleEmitter,
 * } from '@quicore/loggable';
 */

// Base class
export { Loggable } from './lib/Loggable.js';

// Core log event
export { ActivityLog } from './lib/ActivityLog.js';

// Supporting entity classes
export { Agent } from './lib/Agent.js';
export { Detail } from './lib/Detail.js';
export { EventSource } from './lib/EventSource.js';
export { HttpRequest } from './lib/HttpRequest.js';
export { LogError } from './lib/LogError.js';
export { Network } from './lib/Network.js';
export { Outcome } from './lib/Outcome.js';
export { Process } from './lib/Process.js';
export { Resource } from './lib/Resource.js';
export { User } from './lib/User.js';

// Transport
export { Emitter, ConsoleEmitter } from './lib/Emitter.js';

// Constants & Enums
export {
  Severity,
  SeverityNumber,
  OutcomeCode,
  ActivityType,
  UserType,
  DataClassification,
  HttpMethod,
} from './lib/constants.js';
