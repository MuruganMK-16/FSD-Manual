const express = require('express');
const app = express();
const port = 3000;
const mainRouter = require('./routes/mainRoutes');

app.use('/', mainRouter);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});