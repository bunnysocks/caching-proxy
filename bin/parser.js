#!/usr/bin/env node

import chalk from "chalk";
import proxyServer from './proxy/server.js';
const options = process.argv

export const banner = `
${chalk.cyan.bold("Caching-Proxy CLI")}
${chalk.gray("Fast and Reliable In-Memory Caching HTTP Proxy Server")}
`;

const main = () => {
    if (options[4] == "--origin") {
        let portNo = options[3]
        let originServer = options[5]
        proxyServer(portNo, originServer)
    } else {
        console.log(chalk.red("`--origin` command is missing"))
    }
    
}

const helpCommand = () => {
    console.log(banner)
    console.log(chalk.yellow("Usage:"));
    console.log("   caching-proxy --port <port-number> --origin <origin-server>\n");

    console.log(chalk.yellow("Commands:"));
    console.log("   caching-proxy help")
    console.log("   caching-proxy ping")
    console.log("   caching-proxy version")
}

const version = () => {
    console.log(chalk.blue("v1.0.0"));
}

const pingResponse = () => {
    console.log(chalk.blue("pong :)"));
}

switch (options[2]) {
    case "help":
        helpCommand()
        break;

    case "ping":
        pingResponse()
        break;

    case "version":
        version()
        break;

    case "--port":
        main()
        break;

    default:
        console.log(
        chalk.red("✖ Unknown command:"),
        chalk.bold(options[2])
        );
        console.log(chalk.gray("Run `caching-proxy help` to see available commands"));
}