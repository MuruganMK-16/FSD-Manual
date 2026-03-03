require('dotenv').config();
const http = require('http');
const cloudinary = require('cloudinary').v2;
const formidable = require('formidable');

// Configure Cloudinary using environment variables
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
  secure: true,
});

const server = http.createServer((req, res) => {

  // Handle POST request (File Upload)
  if (req.method === 'POST') {

    const form = new formidable.IncomingForm({ multiples: true });

    form.parse(req, async (err, fields, files) => {

      if (err) {
        console.error('Formidable Error:', err);
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        return res.end('Error parsing the files.');
      }

      const uploadedFiles = Array.isArray(files.image)
        ? files.image
        : [files.image];

      if (!uploadedFiles || !uploadedFiles[0]) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        return res.end('No files were uploaded.');
      }

      try {
        const uploadPromises = uploadedFiles.map(file => {

          const mimeType = file.mimetype || file.type;

          if (!mimeType || !mimeType.startsWith('image/')) {
            throw new Error('Only image files are allowed.');
          }

          return cloudinary.uploader.upload(file.filepath, {
            resource_type: 'image',
            folder: 'uploads'
          });
        });

        const results = await Promise.all(uploadPromises);
        const urls = results.map(result => result.secure_url);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          message: 'Images uploaded successfully!',
          urls: urls
        }, null, 2));

      } catch (error) {
        console.error('Cloudinary Upload Error:', error);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error uploading to Cloudinary: ' + error.message);
      }

    });

  } else {
    // Serve HTML upload form
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Upload Image(s)</title>
      </head>
      <body>
        <h2>Upload Single or Multiple Images to Cloud Storage</h2>
        <form action="/" enctype="multipart/form-data" method="post">
          <input type="file" name="image" multiple required />
          <br><br>
          <button type="submit">Upload Image(s)</button>
        </form>
      </body>
      </html>
    `);
  }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});