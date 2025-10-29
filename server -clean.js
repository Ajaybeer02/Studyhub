const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const frontendPath = path.join(__dirname, 'Frontend');
console.log("Serving from folder:", frontendPath);

app.use(express.static(frontendPath));

app.get('/', (req, res) => {
  const fileToSend = path.join(frontendPath, 'index.html');
  console.log("Will send file:", fileToSend);
  res.sendFile(fileToSend, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(err.status || 500).send("Cannot load index.html");
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server-clean running at http://localhost:${PORT}`);
});
