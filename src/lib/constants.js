/**
 * @fileoverview Constants and enumerations for the loggable library.
 * Provides standardized values for severity levels, outcome codes,
 * and activity types — aligned with OpenTelemetry Severity Numbers
 * and industry-standard audit schemas.
 *
 * @module constants
 * @author quicore
 * @license MIT
 */

/**
 * Log severity levels aligned with OpenTelemetry Severity Numbers.
 * Use these instead of raw strings to ensure consistent filtering and routing.
 *
 * @readonly
 * @enum {string}
 * @see https://opentelemetry.io/docs/specs/otel/logs/data-model/#severity-fields
 *
 * @example
 * const log = new ActivityLog('access', 'read', Severity.INFO);
 */
const Severity = Object.freeze({
  /** Fine-grained debugging information (OTel 1-4) */
  TRACE: 'trace',
  /** Debugging information (OTel 5-8) */
  DEBUG: 'debug',
  /** Normal operational messages (OTel 9-12) */
  INFO: 'info',
  /** Potential issues that deserve attention (OTel 13-16) */
  WARN: 'warn',
  /** Error conditions that should be investigated (OTel 17-20) */
  ERROR: 'error',
  /** System is unusable, immediate attention required (OTel 21-24) */
  FATAL: 'fatal',
});

/**
 * Numeric severity mapping for filtering and comparison.
 * Higher numbers indicate more severe conditions.
 *
 * @readonly
 * @enum {number}
 *
 * @example
 * if (SeverityNumber[log.severity] >= SeverityNumber.ERROR) {
 *   alertOpsTeam(log);
 * }
 */
const SeverityNumber = Object.freeze({
  [Severity.TRACE]: 1,
  [Severity.DEBUG]: 5,
  [Severity.INFO]: 9,
  [Severity.WARN]: 13,
  [Severity.ERROR]: 17,
  [Severity.FATAL]: 21,
});

/**
 * Standard outcome codes for activity results.
 * Use these for consistent outcome classification across services.
 *
 * @readonly
 * @enum {string}
 *
 * @example
 * const outcome = new Outcome(OutcomeCode.SUCCESS, 'Login completed');
 */
const OutcomeCode = Object.freeze({
  /** Operation completed successfully */
  SUCCESS: 'SUCCESS',
  /** Operation failed due to an error */
  FAILURE: 'FAILURE',
  /** Operation failed due to invalid input or permissions */
  DENIED: 'DENIED',
  /** Operation did not complete within the expected time */
  TIMEOUT: 'TIMEOUT',
  /** Operation was skipped or not applicable */
  SKIPPED: 'SKIPPED',
  /** Operation result is not yet known (async) */
  PENDING: 'PENDING',
  /** Operation partially succeeded */
  PARTIAL: 'PARTIAL',
  /** Operation was retried */
  RETRY: 'RETRY',
});

/**
 * Standard activity types for log classification.
 * Aligned with common audit event categories.
 *
 * @readonly
 * @enum {string}
 *
 * @example
 * const log = new ActivityLog(ActivityType.AUTHENTICATION, 'login', Severity.INFO);
 */
const ActivityType = Object.freeze({
  /** User authentication events (login, logout, MFA) */
  AUTHENTICATION: 'authentication',
  /** Resource access events (read, write, list) */
  ACCESS: 'access',
  /** Data modification events (create, update, delete) */
  MODIFICATION: 'modification',
  /** System lifecycle events (start, stop, restart) */
  SYSTEM: 'system',
  /** Network-level events (connection, disconnection) */
  NETWORK: 'network',
  /** Security-related events (intrusion, violation) */
  SECURITY: 'security',
  /** API call events (request, response) */
  API: 'api',
  /** Data transfer events (import, export, sync) */
  DATA_TRANSFER: 'data_transfer',
  /** Configuration change events */
  CONFIGURATION: 'configuration',
  /** User account management events */
  USER_MANAGEMENT: 'user_management',
  /** Scheduled or automated task events */
  TASK: 'task',
  /** Business process/workflow events */
  WORKFLOW: 'workflow',
});

/**
 * User type classifications.
 *
 * @readonly
 * @enum {string}
 */
const UserType = Object.freeze({
  /** Human end user */
  HUMAN: 'human',
  /** Service account or machine identity */
  SERVICE: 'service',
  /** Administrative user */
  ADMIN: 'admin',
  /** System-level identity */
  SYSTEM: 'system',
  /** External/third-party identity */
  EXTERNAL: 'external',
});

/**
 * Data classification levels for compliance labeling.
 *
 * @readonly
 * @enum {string}
 *
 * @example
 * log.dataClassification = DataClassification.PHI;
 */
const DataClassification = Object.freeze({
  /** Publicly available information */
  PUBLIC: 'public',
  /** Internal use only */
  INTERNAL: 'internal',
  /** Confidential business data */
  CONFIDENTIAL: 'confidential',
  /** Protected Health Information (HIPAA) */
  PHI: 'phi',
  /** Personally Identifiable Information (GDPR/CCPA) */
  PII: 'pii',
  /** Restricted/secret data */
  RESTRICTED: 'restricted',
});

/**
 * HTTP methods enumeration.
 *
 * @readonly
 * @enum {string}
 */
const HttpMethod = Object.freeze({
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
  HEAD: 'HEAD',
  OPTIONS: 'OPTIONS',
  TRACE: 'TRACE',
});

export {
  Severity,
  SeverityNumber,
  OutcomeCode,
  ActivityType,
  UserType,
  DataClassification,
  HttpMethod,
};
