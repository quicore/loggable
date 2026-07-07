import { Loggable } from "./Loggable";
import { Network } from "./Network";
import { User } from "./User";

/**
 * Represents agent information
 */
export class Agent extends Loggable {
    /**
     * @param {User} user - User instance
     * @param {Network} network - Network instance
     */
    constructor(user = null, network = null) {
        const props = {};
        if (user instanceof User) props.user = user;
        if (network instanceof Network) props.network = network;
        super(props);
    }

    get user() { return this.log.user; }
    set user(user) {
        if (user instanceof User) {
            this.log.user = user;
        } else {
            throw new Error("Invalid User instance");
        }
    }

    get network() { return this.log.network; }
    set network(network) {
        if (network instanceof Network) {
            this.log.network = network;
        } else {
            throw new Error("Invalid Network instance");
        }
    }

    get authorization() { return this.log.authorization; }
    set authorization(authorization) { this.log.authorization = authorization; }

    get requestor() { return this.log.requestor; }
    set requestor(requestor) { this.log.requestor = requestor; }

    get session() { return this.log.session; }
    set session(session) { this.log.session = session; }
}