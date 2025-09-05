// Worker implementation to optimize performance
const { mean } = require('./stats');
const { parentPort, workerData } = require('worker_threads');
const result = mean(workerData);
parentPort.postMessage(result);