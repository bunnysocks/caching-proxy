#!/usr/bin/env node

import chalk from 'chalk';
const log = console.log;
const options = process.argv
let portNo, originServer

if (options[3] == "--port" && options[5] == "--origin") {
    portNo = options[4]
    originServer = options[6]
}