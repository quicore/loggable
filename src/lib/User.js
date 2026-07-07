import { Loggable } from "./Loggable";


/**
 * Represents user information
 */
export class User extends Loggable {
    /**
     * @param {string} uid - User identifier
     * @param {string} type - User type (e.g., 'human', 'service', 'admin')
     */
    constructor(uid = '', type = '') {
        super({ uid, type, roles: [], groups: [] });
    }

    get type() { return this.log.type; }
    set type(type) { this.log.type = type; }

    get uid() { return this.log.uid; }
    set uid(uid) { this.log.uid = uid; }

    get namespace() { return this.log.namespace; }
    set namespace(namespace) { this.log.namespace = namespace; }

    get name() { return this.log.name; }
    set name(name) { this.log.name = name; }

    get email() { return this.log.email; }
    set email(email) { this.log.email = email; }

    get roles() { return this.log.roles; }
    set roles(roles) { this.log.roles = roles; }

    get groups() { return this.log.groups; }
    set groups(groups) { this.log.groups = groups; }
}
