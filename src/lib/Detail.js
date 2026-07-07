import { Loggable } from "./Loggable";

/**
 * Represents additional detail information
 */
export class Detail extends Loggable {
    /**
     * @param {string} type - Detail type
     * @param {*} value - Detail value
     */
    constructor(type = '', value = '') {
        super({ type, value });
    }

    get type() { return this.log.type; }
    set type(type) { this.log.type = type; }

    get value() { return this.log.value; }
    set value(value) { this.log.value = value; }
}
