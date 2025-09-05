const express = require('express');
const fs = require('fs');
const path = require('path');
const { Worker } = require('worker_threads'); // Use worker thread to optimize performance
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');
const WORKER_PATH = path.join(__dirname, '../utils/stats-worker.js');

// Wroker function to run the stats
function runStats(workerData) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(WORKER_PATH, { workerData });
    worker.on('message', resolve);
    worker.on('error', reject);
    worker.on('exit', (code) => {
      if (code !== 0)
        reject(new Error(`Worker has exited with code ${code}`));
    });
  });
}

// GET /api/stats
router.get('/', (req, res, next) => {
  fs.readFile(DATA_PATH, (err, raw) => {
    if (err) return next(err);

    const items = JSON.parse(raw);
    // Intentional heavy CPU calculation
    // const stats = {
    //   total: items.length,
    //   averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
    // };

    runStats(items)
      .then((averagePrice) => {
        const stats = {
          total: items.length,
          averagePrice
        };
        res.status(200).json(stats);
      }).catch(err => {
        next(err);
      })
  });
});

module.exports = router;