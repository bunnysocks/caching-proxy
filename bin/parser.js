#!/usr/bin/env node

import chalk from 'chalk';
const log = console.log;

log("CLI works");

if (process.argv[2] == "--clear-cache") {
    log('cache cleared')
}

if (process.argv[2] == "--port" && process.argv[4] == "--origin") {
    log(process.argv[3], process.argv[5])
}