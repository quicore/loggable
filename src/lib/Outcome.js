import { Loggable } from "./Loggable";

/**
 * Represents the outcome of an activity
 */
export class Outcome extends Loggable {
    /**
     * @param {string} code - Outcome code (e.g., 'SUCCESS', 'FAILURE')
     * @param {string} detail - Detailed description of the outcome
     */
    constructor(code = '', detail = '') {
        super({ code, detail });
    }

    get code() { return this.log.code; }
    set code(code) { this.log.code = code; }

    get detail() { return this.log.detail; }
    set detail(detail) { this.log.detail = detail; }
}