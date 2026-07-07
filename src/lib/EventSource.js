import { Loggable } from "./Loggable";

/**
 * Represents an event source
 */
export class EventSource extends Loggable {
    /**
     * @param {string} type - Source type (e.g., 'application', 'system', 'security')
     */
    constructor(type = '') {
        super({ type });
    }

    get type() { return this.log.type; }
    set type(type) { this.log.type = type; }

    get name() { return this.log.name; }
    set name(name) { this.log.name = name; }

    get version() { return this.log.version; }
    set version(version) { this.log.version = version; }

    get vendor() { return this.log.vendor; }
    set vendor(vendor) { this.log.vendor = vendor; }

    get category() { return this.log.category; }
    set category(category) { this.log.category = category; }
}