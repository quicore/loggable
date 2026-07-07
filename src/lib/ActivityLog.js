/**
 * @fileoverview Core ActivityLog model — the primary class for structured activity logging.
 * Aggregates all supporting classes into a single, serializable log event.
 *
 * Aligned with:
 * - OpenTelemetry Logs Data Model (trace_id, span_id, severity_number)
 * - Elastic Common Schema (ECS) event structure
 * - FHIR AuditEvent (agent, source, entity/resource, outcome)
 *
 * @module ActivityLog
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';
import { Agent } from './Agent.js';
import { Detail } from './Detail.js';
import { EventSource } from './EventSource.js';
import { HttpRequest } from './HttpRequest.js';
import { LogError } from './LogError.js';
import { Network } from './Network.js';
import { Outcome } from './Outcome.js';
import { Process } from './Process.js';
import { Resource } from './Resource.js';

/**
 * The main structured activity log event class.
 * Captures who did what, to which resource, when, from where, and what happened.
 *
 * @class ActivityLog
 * @extends Loggable
 *
 * @example
 * import {
 *   ActivityLog, Agent, User, Network, Resource, Outcome,
 *   Severity, OutcomeCode, ActivityType, UserType,
 * } from '@quicore/loggable';
 *
 * const log = new ActivityLog(ActivityType.AUTHENTICATION, 'login', Severity.INFO);
 * log.description = 'User login attempt via SSO';
 * log.traceId = 'abc123def456';
 * log.spanId = 'span-789';
 * log.correlationId = 'req-001';
 *
 * const user = new User('usr-42', UserType.HUMAN);
 * const network = new Network('10.0.1.5', 'gateway.corp');
 * log.addAgent(new Agent(user, network));
 *
 * log.addResource(new Resource('application', 'sso-portal'));
 * log.outcome = new Outcome(OutcomeCode.SUCCESS, 'Login completed');
 *
 * console.log(JSON.stringify(log.toJSON(), null, 2));
 */
class ActivityLog extends Loggable {
  /**
   * Creates a new ActivityLog event.
   *
   * @param {string} [type=''] - Activity type. Use {@link ActivityType} constants.
   * @param {string} [action=''] - Specific action performed (e.g., 'login', 'read', 'delete').
   * @param {string} [severity='info'] - Log severity level. Use {@link Severity} constants.
   * @param {Outcome|null} [outcome=null] - Optional outcome of the activity.
   */
  constructor(type = '', action = '', severity = 'info', outcome = null) {
    const occurred = {
      start: new Date(),
      end: new Date(),
    };
    const recordedAt = new Date();

    const props = {
      type,
      action,
      severity,
      occurred,
      recordedAt,
      subtype: [],
      tags: [],
      source: [],
      detail: [],
      agent: [],
      resource: [],
    };

    if (outcome instanceof Outcome) props.outcome = outcome;
    super(props);
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // Core Classification
  // ─────────────────────────────────────────────────────────────────────────────

  /** @type {string} - Activity type (authentication, access, modification, etc.) */
  get type() { return this.log.type; }
  set type(type) { this.log.type = type; }

  /** @type {string} - Specific action performed */
  get action() { return this.log.action; }
  set action(action) { this.log.action = action; }

  /** @type {string} - Log severity level */
  get severity() { return this.log.severity; }
  set severity(severity) { this.log.severity = severity; }

  /** @type {Outcome} - Activity outcome */
  get outcome() { return this.log.outcome; }
  set outcome(outcome) {
    if (outcome instanceof Outcome) {
      this.log.outcome = outcome;
    } else {
      throw new Error('Invalid Outcome instance');
    }
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // Timestamps
  // ─────────────────────────────────────────────────────────────────────────────

  /**
   * @type {Object} - When the activity occurred.
   * @property {Date} start - Activity start time.
   * @property {Date} end - Activity end time.
   */
  get occurred() { return this.log.occurred; }
  set occurred(occurred) { this.log.occurred = occurred; }

  /** @type {Date} - When the log was recorded (may differ from occurred for async events) */
  get recordedAt() { return this.log.recordedAt; }
  set recordedAt(recordedAt) { this.log.recordedAt = recordedAt; }

  // ─────────────────────────────────────────────────────────────────────────────
  // Distributed Tracing (OpenTelemetry-aligned)
  // ─────────────────────────────────────────────────────────────────────────────

  /**
   * W3C Trace ID — correlates logs across services in a distributed trace.
   * 32-character hex string per W3C Trace Context specification.
   *
   * @type {string}
   * @see https://www.w3.org/TR/trace-context/#trace-id
   */
  get traceId() { return this.log.traceId; }
  set traceId(traceId) { this.log.traceId = traceId; }

  /**
   * W3C Span ID — identifies the specific operation within a trace.
   * 16-character hex string per W3C Trace Context specification.
   *
   * @type {string}
   * @see https://www.w3.org/TR/trace-context/#parent-id
   */
  get spanId() { return this.log.spanId; }
  set spanId(spanId) { this.log.spanId = spanId; }

  /**
   * Application-level correlation ID for grouping related activities
   * (e.g., all logs from a single HTTP request lifecycle).
   *
   * @type {string}
   */
  get correlationId() { return this.log.correlationId; }
  set correlationId(correlationId) { this.log.correlationId = correlationId; }

  /**
   * Parent log ID — creates a tree of causally-related events.
   * Enables hierarchical log views (request → sub-operations).
   *
   * @type {string}
   */
  get parentLogId() { return this.log.parentLogId; }
  set parentLogId(parentLogId) { this.log.parentLogId = parentLogId; }

  // ─────────────────────────────────────────────────────────────────────────────
  // Classification & Metadata
  // ─────────────────────────────────────────────────────────────────────────────

  /** @type {string[]} - Sub-type classifiers for finer categorization */
  get subtype() { return this.log.subtype; }
  set subtype(subtype) { this.log.subtype = subtype; }

  /** @type {string} - High-level category grouping */
  get category() { return this.log.category; }
  set category(category) { this.log.category = category; }

  /** @type {string} - Deployment environment (production, staging, development) */
  get environment() { return this.log.environment; }
  set environment(environment) { this.log.environment = environment; }

  /** @type {string} - Schema version for forward/backward compatibility */
  get version() { return this.log.version; }
  set version(version) { this.log.version = version; }

  /** @type {string} - Human-readable description of the activity */
  get description() { return this.log.description; }
  set description(description) { this.log.description = description; }

  /** @type {string} - Security classification label */
  get securityLabel() { return this.log.securityLabel; }
  set securityLabel(securityLabel) { this.log.securityLabel = securityLabel; }

  /** @type {string[]} - Free-form tags for filtering and grouping */
  get tags() { return this.log.tags; }
  set tags(tags) { this.log.tags = tags; }

  // ─────────────────────────────────────────────────────────────────────────────
  // Multi-tenancy
  // ─────────────────────────────────────────────────────────────────────────────

  /** @type {string} - Tenant/organization identifier for multi-tenant systems */
  get tenantId() { return this.log.tenantId; }
  set tenantId(tenantId) { this.log.tenantId = tenantId; }

  /** @type {string} - Organization identifier (may differ from tenantId in hierarchies) */
  get orgId() { return this.log.orgId; }
  set orgId(orgId) { this.log.orgId = orgId; }

  // ─────────────────────────────────────────────────────────────────────────────
  // Compliance & Governance
  // ─────────────────────────────────────────────────────────────────────────────

  /**
   * Data classification level. Use {@link DataClassification} constants.
   * @type {string}
   */
  get dataClassification() { return this.log.dataClassification; }
  set dataClassification(dataClassification) { this.log.dataClassification = dataClassification; }

  /** @type {string} - Retention policy identifier or duration */
  get retention() { return this.log.retention; }
  set retention(retention) { this.log.retention = retention; }

  /** @type {string|string[]} - Compliance frameworks this log satisfies (HIPAA, SOC2, GDPR) */
  get compliance() { return this.log.compliance; }
  set compliance(compliance) { this.log.compliance = compliance; }

  // ─────────────────────────────────────────────────────────────────────────────
  // Technical Context
  // ─────────────────────────────────────────────────────────────────────────────

  /** @type {Network} - Network-level context for this activity */
  get network() { return this.log.network; }
  set network(network) {
    if (network instanceof Network) {
      this.log.network = network;
    } else {
      throw new Error('Invalid Network instance');
    }
  }

  /** @type {EventSource[]} - Sources that generated this event */
  get source() { return this.log.source; }
  set source(source) { this.log.source = source; }

  /** @type {string} - Associated query (SQL, GraphQL, search) */
  get query() { return this.log.query; }
  set query(query) { this.log.query = query; }

  /** @type {Detail[]} - Additional key-value metadata */
  get detail() { return this.log.detail; }
  set detail(detail) { this.log.detail = detail; }

  /** @type {HttpRequest} - HTTP request/response context */
  get httpRequest() { return this.log.httpRequest; }
  set httpRequest(httpRequest) {
    if (httpRequest instanceof HttpRequest) {
      this.log.httpRequest = httpRequest;
    } else {
      throw new Error('Invalid HttpRequest instance');
    }
  }

  /** @type {Agent[]} - Actors involved in this activity */
  get agent() { return this.log.agent; }
  set agent(agent) { this.log.agent = agent; }

  /** @type {Resource[]} - Resources acted upon */
  get resource() { return this.log.resource; }
  set resource(resource) { this.log.resource = resource; }

  /** @type {Process} - Process/service context */
  get process() { return this.log.process; }
  set process(process) {
    if (process instanceof Process) {
      this.log.process = process;
    } else {
      throw new Error('Invalid Process instance');
    }
  }

  /** @type {LogError} - Error/exception details if the activity failed */
  get error() { return this.log.error; }
  set error(error) {
    if (error instanceof LogError) {
      this.log.error = error;
    } else {
      throw new Error('Invalid LogError instance');
    }
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // Convenience Methods
  // ─────────────────────────────────────────────────────────────────────────────

  /**
   * Adds an agent (actor) to this activity log.
   *
   * @param {Agent} agent - Agent instance to add.
   * @throws {Error} If argument is not an Agent instance.
   */
  addAgent(agent) {
    if (agent instanceof Agent) {
      this.log.agent.push(agent);
    } else {
      throw new Error('Invalid Agent instance');
    }
  }

  /**
   * Adds an event source to this activity log.
   *
   * @param {EventSource} source - EventSource instance to add.
   * @throws {Error} If argument is not an EventSource instance.
   */
  addSource(source) {
    if (source instanceof EventSource) {
      this.log.source.push(source);
    } else {
      throw new Error('Invalid EventSource instance');
    }
  }

  /**
   * Adds a detail entry to this activity log.
   *
   * @param {Detail} detail - Detail instance to add.
   * @throws {Error} If argument is not a Detail instance.
   */
  addDetail(detail) {
    if (detail instanceof Detail) {
      this.log.detail.push(detail);
    } else {
      throw new Error('Invalid Detail instance');
    }
  }

  /**
   * Adds a resource target to this activity log.
   *
   * @param {Resource} resource - Resource instance to add.
   * @throws {Error} If argument is not a Resource instance.
   */
  addResource(resource) {
    if (resource instanceof Resource) {
      this.log.resource.push(resource);
    } else {
      throw new Error('Invalid Resource instance');
    }
  }

  /**
   * Marks the end time of the activity occurrence.
   * Call this when an operation completes to capture duration.
   *
   * @returns {ActivityLog} Returns `this` for method chaining.
   */
  end() {
    this.log.occurred.end = new Date();
    return this;
  }
}

export { ActivityLog };
