const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/download', (req, res) => {
  const { url } = req.body;
  
  // Simple response for now - we'll add real YouTube download later
  res.json({
    success: true,
    message: "YouTube download API is working!",
    videoUrl: url,
    downloadLink: "https://example.com/video.mp4"
  });
});

app.listen(3000, () => {
  console.log('YouTube Downloader API running on port 3000');
});
