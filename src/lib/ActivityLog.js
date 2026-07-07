import { Agent } from "./Agent";
import { HttpRequest } from "./HttpRequest";
import { Loggable } from "./Loggable";
import { Network } from "./Network";
import { Outcome } from "./Outcome";
import { Process } from "./Process";
import { Detail } from "./Detail";
import { Resource } from "./Resource";
import { EventSource } from "./EventSource";


/**
 * Main ActivityLog class for comprehensive activity logging
 */
export class ActivityLog extends Loggable {
    /**
     * @param {string} type - Activity type (e.g., 'authentication', 'access', 'modification')
     * @param {string} action - Specific action performed
     * @param {string} severity - Log severity level (e.g., 'info', 'warning', 'error', 'critical')
     * @param {Outcome} outcome - Activity outcome
     */
    constructor(type = '', action = '', severity = 'info', outcome = null) {
        const occurred = { start: new Date(), end: new Date() };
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

    // Essential getters/setters
    get type() { return this.log.type; }
    set type(type) { this.log.type = type; }

    get action() { return this.log.action; }
    set action(action) { this.log.action = action; }

    get severity() { return this.log.severity; }
    set severity(severity) { this.log.severity = severity; }

    get outcome() { return this.log.outcome; }
    set outcome(outcome) {
        if (outcome instanceof Outcome) {
            this.log.outcome = outcome;
        } else {
            throw new Error("Invalid Outcome instance");
        }
    }

    // Time-related
    get occurred() { return this.log.occurred; }
    set occurred(occurred) { this.log.occurred = occurred; }

    get recordedAt() { return this.log.recordedAt; }
    set recordedAt(recordedAt) { this.log.recordedAt = recordedAt; }

    // Classification
    get subtype() { return this.log.subtype; }
    set subtype(subtype) { this.log.subtype = subtype; }

    get category() { return this.log.category; }
    set category(category) { this.log.category = category; }

    get environment() { return this.log.environment; }
    set environment(environment) { this.log.environment = environment; }

    get version() { return this.log.version; }
    set version(version) { this.log.version = version; }

    // Context
    get description() { return this.log.description; }
    set description(description) { this.log.description = description; }

    get securityLabel() { return this.log.securityLabel; }
    set securityLabel(securityLabel) { this.log.securityLabel = securityLabel; }

    get tags() { return this.log.tags; }
    set tags(tags) { this.log.tags = tags; }

    get parentLogId() { return this.log.parentLogId; }
    set parentLogId(parentLogId) { this.log.parentLogId = parentLogId; }

    get correlationId() { return this.log.correlationId; }
    set correlationId(correlationId) { this.log.correlationId = correlationId; }

    get traceId() { return this.log.traceId; }
    set traceId(traceId) { this.log.traceId = traceId; }

    // Technical details
    get network() { return this.log.network; }
    set network(network) {
        if (network instanceof Network) {
            this.log.network = network;
        } else {
            throw new Error("Invalid Network instance");
        }
    }

    get source() { return this.log.source; }
    set source(source) { this.log.source = source; }

    get query() { return this.log.query; }
    set query(query) { this.log.query = query; }

    get detail() { return this.log.detail; }
    set detail(detail) { this.log.detail = detail; }

    get httpRequest() { return this.log.httpRequest; }
    set httpRequest(httpRequest) {
        if (httpRequest instanceof HttpRequest) {
            this.log.httpRequest = httpRequest;
        } else {
            throw new Error("Invalid HttpRequest instance");
        }
    }

    get agent() { return this.log.agent; }
    set agent(agent) { this.log.agent = agent; }

    get resource() { return this.log.resource; }
    set resource(resource) { this.log.resource = resource; }

    get process() { return this.log.process; }
    set process(process) {
        if (process instanceof Process) {
            this.log.process = process;
        } else {
            throw new Error("Invalid Process instance");
        }
    }

    // Metadata
    get dataClassification() { return this.log.dataClassification; }
    set dataClassification(dataClassification) { this.log.dataClassification = dataClassification; }

    get retention() { return this.log.retention; }
    set retention(retention) { this.log.retention = retention; }

    get compliance() { return this.log.compliance; }
    set compliance(compliance) { this.log.compliance = compliance; }

    /**
     * Helper methods for adding array items
     */
    addAgent(agent) {
        if (agent instanceof Agent) {
            this.log.agent.push(agent);
        } else {
            throw new Error("Invalid Agent instance");
        }
    }

    addSource(source) {
        if (source instanceof EventSource) {
            this.log.source.push(source);
        } else {
            throw new Error("Invalid EventSource instance");
        }
    }

    addDetail(detail) {
        if (detail instanceof Detail) {
            this.log.detail.push(detail);
        } else {
            throw new Error("Invalid Detail instance");
        }
    }

    addResource(resource) {
        if (resource instanceof Resource) {
            this.log.resource.push(resource);
        } else {
            throw new Error("Invalid Resource instance");
        }
    }
}