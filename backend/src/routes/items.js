const express = require('express');
// const fs = require('fs');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

// Function to read file content asynchronously
async function readDataContent() {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf-8'); 
    return data; // Return the file content
  } catch (err) {
    throw err; // Re-throw the error to handle by the calling program
  }
}

// Update function to use the asynchronous data reading implementation
async function readData() {
  try {
    const content = await readDataContent();
    return JSON.parse(content);
  } catch (err) {
    throw err; // Re-throw the error to handle by the calling program
  }
}

// Function to write content to file
async function writeData(data) {
  try {
    await fs.writeFile(DATA_PATH, data, 'utf-8');
  } catch (err) {
    throw err; // Re-throw the error to handle by the calling program
  }
}

// GET /api/items
router.get('/', (req, res, next) => {
  try {
    readData()
      .then((data) => {
        // Extract page, limit and search query from query parameters
        const { page, limit, q } = req.query;

        let results = data;
        if (q) { // If there is search query
          // Simple substring search (sub‑optimal)
          results = results.filter(item => item.name.toLowerCase().includes(q.toLowerCase()));
        }

        if (page && limit) { // If there are pagination page and limit
          // results = results.slice(0, parseInt(limit));
          // Calculate the start and end index
          const startIndex = (page - 1) * limit;
          const endIndex = page * limit;
          results = results.slice(startIndex, endIndex);
        }
        // res.json(results);
        // Send pagination details with results
        res.json({
          page,
          limit,
          totalItems: data.length,
          totalPages: Math.ceil(data.length / limit || 1),
          items: results,
        });
      })
      .catch(err => {
        next(err);
      });
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get('/:id', (req, res, next) => {
  try {
    readData().then((data) => {
        const item = data.find(i => i.id === parseInt(req.params.id));
        if (!item) {
          const err = new Error('Item not found');
          err.status = 404;
          throw err;
        }
        res.json(item);
      })
      .catch(err => {
        next(err);
      });
  } catch (err) {
    next(err);
  }
});

// POST /api/items
router.post('/', (req, res, next) => {
  try {
    // TODO: Validate payload (intentional omission)
    const item = req.body;
    readData().then((data) => {
      item.id = Date.now();
      data.push(item);
      writeData(JSON.stringify(data, null, 2)).then(() => {
        res.status(201).json(item);
      }).catch((err) => {
        next(err);
      })
    })
    .catch(err => {
      next(err);
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;