import { Loggable } from "./Loggable";

/**
 * Represents process/service information
 */
export class Process extends Loggable {
    /**
     * @param {string} name - Process name
     * @param {number} pid - Process ID
     */
    constructor(name = '', pid = null) {
        super({ name, pid, args: [] });
    }

    get name() { return this.log.name; }
    set name(name) { this.log.name = name; }

    get pid() { return this.log.pid; }
    set pid(pid) { this.log.pid = pid; }

    get ppid() { return this.log.ppid; }
    set ppid(ppid) { this.log.ppid = ppid; }

    get command() { return this.log.command; }
    set command(command) { this.log.command = command; }

    get args() { return this.log.args; }
    set args(args) { this.log.args = args; }

    get workingDirectory() { return this.log.workingDirectory; }
    set workingDirectory(workingDirectory) { this.log.workingDirectory = workingDirectory; }

    get executable() { return this.log.executable; }
    set executable(executable) { this.log.executable = executable; }

    get owner() { return this.log.owner; }
    set owner(owner) { this.log.owner = owner; }

    get startTime() { return this.log.startTime; }
    set startTime(startTime) { this.log.startTime = startTime; }
}