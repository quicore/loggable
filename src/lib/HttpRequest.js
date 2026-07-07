/**
 * @fileoverview HTTP request/response model for structured activity logs.
 * Captures full request context for API auditing and debugging.
 *
 * @module HttpRequest
 * @author quicore
 * @license MIT
 */

import { Loggable } from './Loggable.js';

/**
 * Represents an HTTP request and its response metadata.
 * Designed for API gateway logging, request tracing, and performance analysis.
 *
 * @class HttpRequest
 * @extends Loggable
 *
 * @example
 * import { HttpRequest, HttpMethod } from '@quicore/loggable';
 *
 * const req = new HttpRequest(HttpMethod.POST, '/api/v1/patients');
 * req.statusCode = 201;
 * req.responseTime = 142;
 * req.headers = { 'content-type': 'application/json' };
 * req.protocol = 'HTTP/1.1';
 */
class HttpRequest extends Loggable {
  /**
   * @param {string} [method=''] - HTTP method. Use {@link HttpMethod} constants.
   * @param {string} [url=''] - Request URL or path.
   */
  constructor(method = '', url = '') {
    super({ method, url });
  }

  /** @type {string} - HTTP method (GET, POST, PUT, DELETE, etc.) */
  get method() { return this.log.method; }
  set method(method) { this.log.method = method; }

  /** @type {string} - Request URL or path */
  get url() { return this.log.url; }
  set url(url) { this.log.url = url; }

  /** @type {boolean} - Whether the connection was TLS/SSL secured */
  get secure() { return this.log.secure; }
  set secure(secure) { this.log.secure = secure; }

  /** @type {Object} - Request/response headers (sanitized — no auth tokens) */
  get headers() { return this.log.headers; }
  set headers(headers) { this.log.headers = headers; }

  /** @type {*} - Request body (use with caution — avoid logging PII) */
  get body() { return this.log.body; }
  set body(body) { this.log.body = body; }

  /** @type {Object} - Query/path parameters */
  get parameters() { return this.log.parameters; }
  set parameters(parameters) { this.log.parameters = parameters; }

  /** @type {Object} - Cookies (sanitized — no session tokens) */
  get cookies() { return this.log.cookies; }
  set cookies(cookies) { this.log.cookies = cookies; }

  /** @type {string} - Protocol version (HTTP/1.1, HTTP/2, h3) */
  get protocol() { return this.log.protocol; }
  set protocol(protocol) { this.log.protocol = protocol; }

  /** @type {number} - HTTP response status code */
  get statusCode() { return this.log.statusCode; }
  set statusCode(statusCode) { this.log.statusCode = statusCode; }

  /** @type {number} - Response time in milliseconds */
  get responseTime() { return this.log.responseTime; }
  set responseTime(responseTime) { this.log.responseTime = responseTime; }

  /** @type {number} - Request body size in bytes */
  get requestSize() { return this.log.requestSize; }
  set requestSize(requestSize) { this.log.requestSize = requestSize; }

  /** @type {number} - Response body size in bytes */
  get responseSize() { return this.log.responseSize; }
  set responseSize(responseSize) { this.log.responseSize = responseSize; }
}

export { HttpRequest };
