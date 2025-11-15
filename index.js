const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Root route - for testing
app.get('/', (req, res) => {
  res.json({ message: 'YouTube Downloader API is working!' });
});

// Download route - GET method
app.get('/download', (req, res) => {
  const { url } = req.query;
  
  res.json({
    success: true,
    message: "YouTube download request received!",
    videoUrl: url,
    downloadLink: `https://example.com/download?video=${encodeURIComponent(url)}`,
    status: "processing"
  });
});

// Download route - POST method
app.post('/download', (req, res) => {
  const { url } = req.body;
  
  res.json({
    success: true,
    message: "YouTube download request received!",
    videoUrl: url,
    downloadLink: `https://example.com/download?video=${encodeURIComponent(url)}`,
    status: "processing"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
