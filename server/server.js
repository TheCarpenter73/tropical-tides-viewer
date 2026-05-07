const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());

// Target directory containing the photo subfolders
const baseDir = process.env.BASE_DIR || path.join(__dirname, 'images');

// Serve the images statically
app.use('/images', express.static(baseDir));

// Endpoint to get all subfolders (categories)
app.get('/api/categories', (req, res) => {
  try {
    const categories = fs.readdirSync(baseDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    res.json(categories);
  } catch (err) {
    console.error("Error reading categories:", err);
    res.status(500).json({ error: "Failed to read directories" });
  }
});

// Endpoint to get all photos in a specific category
app.get('/api/photos', (req, res) => {
  const category = req.query.category;
  if (!category) {
    return res.status(400).json({ error: "Category query parameter is required" });
  }

  // Prevent directory traversal attacks
  const normalizedBase = path.normalize(baseDir);
  const categoryPath = path.normalize(path.join(baseDir, category));
  
  if (!categoryPath.startsWith(normalizedBase)) {
    return res.status(403).json({ error: "Invalid category path" });
  }

  try {
    const files = fs.readdirSync(categoryPath)
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext);
      })
      .map(file => {
        return {
          id: file,
          url: `/images/${encodeURIComponent(category)}/${encodeURIComponent(file)}`,
          name: file.replace(/\.[^/.]+$/, "")
        };
      });
      
    res.json(files);
  } catch (err) {
    console.error(`Error reading photos for category ${category}:`, err);
    res.status(500).json({ error: "Failed to read photos" });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
