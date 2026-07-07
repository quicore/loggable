/**
 * @fileoverview Network context model for structured activity logs.
 * Captures IP, host, port, protocol, and geo/ASN metadata for forensics.
 *
 * @module Network
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents network-level context associated with an activity.
 * Useful for security auditing, geo-fencing, and forensic analysis.
 *
 * @class Network
 * @extends Loggable
 *
 * @example
 * import { Network } from '@quicore/loggable';
 *
 * const net = new Network('10.0.1.42', 'api-gateway.internal');
 * net.port = 443;
 * net.protocol = 'https';
 * net.zone = 'us-east-1a';
 * net.geo = { country: 'US', region: 'Virginia' };
 */
class Network extends Loggable {
  /**
   * @param {string} [ip=''] - Source or destination IP address.
   * @param {string} [host=''] - Hostname or FQDN.
   */
  constructor(ip = '', host = '') {
    super({ ip, host });
  }

  /** @type {string} - IP address (IPv4 or IPv6) */
  get ip() { return this.log.ip; }
  set ip(ip) { this.log.ip = ip; }

  /** @type {string} - Hostname or FQDN */
  get host() { return this.log.host; }
  set host(host) { this.log.host = host; }

  /** @type {number} - Port number */
  get port() { return this.log.port; }
  set port(port) { this.log.port = port; }

  /** @type {string} - Network protocol (tcp, udp, https, grpc) */
  get protocol() { return this.log.protocol; }
  set protocol(protocol) { this.log.protocol = protocol; }

  /** @type {string} - Network zone or availability zone */
  get zone() { return this.log.zone; }
  set zone(zone) { this.log.zone = zone; }

  /** @type {string|number} - Autonomous System Number for IP origin tracking */
  get asn() { return this.log.asn; }
  set asn(asn) { this.log.asn = asn; }

  /** @type {Object} - Geolocation data (country, region, city, lat, lon) */
  get geo() { return this.log.geo; }
  set geo(geo) { this.log.geo = geo; }
}

export { Network };
