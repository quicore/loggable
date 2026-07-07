import { Loggable } from "./Loggable";

/**
 * Represents resource/target information
 */
export class Resource extends Loggable {
    /**
     * @param {string} type - Resource type (e.g., 'file', 'database', 'api')
     * @param {string} name - Resource name/identifier
     */
    constructor(type = '', name = '') {
        super({ type, name });
    }

    get type() { return this.log.type; }
    set type(type) { this.log.type = type; }

    get name() { return this.log.name; }
    set name(name) { this.log.name = name; }

    get id() { return this.log.id; }
    set id(id) { this.log.id = id; }

    get path() { return this.log.path; }
    set path(path) { this.log.path = path; }

    get owner() { return this.log.owner; }
    set owner(owner) { this.log.owner = owner; }

    get permissions() { return this.log.permissions; }
    set permissions(permissions) { this.log.permissions = permissions; }

    get size() { return this.log.size; }
    set size(size) { this.log.size = size; }

    get hash() { return this.log.hash; }
    set hash(hash) { this.log.hash = hash; }

    get version() { return this.log.version; }
    set version(version) { this.log.version = version; }
}