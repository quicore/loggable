/**
 * A base class to handle common logging properties and toJSON conversion.
 */
export class Loggable {
    /**
     * @param {Object} props - Initial properties for the log object.
     */
    constructor(props = {}) {
        this.log = props;
    }

    /**
     * Recursively converts the log object to a JSON representation,
     * including nested Loggable instances.
     * @returns {Object} A plain JavaScript object suitable for JSON.stringify.
     */
    toJSON() {
        const result = {};
        for (const key in this.log) {
            const value = this.log[key];

            if (value === null || value === undefined) {
                continue;
            }

            if (value instanceof Loggable) {
                result[key] = value.toJSON();
            } else if (Array.isArray(value)) {
                // Handle arrays of Loggable objects, or simple arrays
                result[key] = value.map(item =>
                    item instanceof Loggable ? item.toJSON() : item
                );
            } else {
                result[key] = value;
            }
        }
        return result;
    }
}