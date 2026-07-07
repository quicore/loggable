import { Loggable } from "./Loggable";

/**
 * Represents HTTP request information
 */
export class HttpRequest extends Loggable {
    /**
     * @param {string} method - HTTP method
     * @param {string} url - Request URL
     */
    constructor(method = '', url = '') {
        super({ method, url });
    }

    get method() { return this.log.method; }
    set method(method) { this.log.method = method; }

    get secure() { return this.log.secure; }
    set secure(secure) { this.log.secure = secure; }

    get url() { return this.log.url; }
    set url(url) { this.log.url = url; }

    get headers() { return this.log.headers; }
    set headers(headers) { this.log.headers = headers; }

    get body() { return this.log.body; }
    set body(body) { this.log.body = body; }

    get parameters() { return this.log.parameters; }
    set parameters(parameters) { this.log.parameters = parameters; }

    get cookies() { return this.log.cookies; }
    set cookies(cookies) { this.log.cookies = cookies; }

    get protocol() { return this.log.protocol; }
    set protocol(protocol) { this.log.protocol = protocol; }

    get statusCode() { return this.log.statusCode; }
    set statusCode(statusCode) { this.log.statusCode = statusCode; }

    get responseTime() { return this.log.responseTime; }
    set responseTime(responseTime) { this.log.responseTime = responseTime; }

    get userAgent() { return this.log.userAgent; }
    set userAgent(userAgent) { this.log.userAgent = userAgent; }

    get referer() { return this.log.referer; }
    set referer(referer) { this.log.referer = referer; }

    get contentType() { return this.log.contentType; }
    set contentType(contentType) { this.log.contentType = contentType; }

    get contentLength() { return this.log.contentLength; }
    set contentLength(contentLength) { this.log.contentLength = contentLength; }
}