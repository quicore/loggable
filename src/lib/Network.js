import { Loggable } from "./Loggable";

/**
 * Represents network information
 */
export class Network extends Loggable {
    /**
     * @param {string} ip - IP address
     * @param {string} host - Host name
     */
    constructor(ip = '', host = '') {
        super({ ip, host });
    }

    get ip() { return this.log.ip; }
    set ip(ip) { this.log.ip = ip; }

    get host() { return this.log.host; }
    set host(host) { this.log.host = host; }

    get port() { return this.log.port; }
    set port(port) { this.log.port = port; }

    get protocol() { return this.log.protocol; }
    set protocol(protocol) { this.log.protocol = protocol; }

    get zone() { return this.log.zone; }
    set zone(zone) { this.log.zone = zone; }

    get asn() { return this.log.asn; }
    set asn(asn) { this.log.asn = asn; }

    get geo() { return this.log.geo; }
    set geo(geo) { this.log.geo = geo; }
}
