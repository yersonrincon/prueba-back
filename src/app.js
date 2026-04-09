// Creation and configuration of the Express APP
const express = require("express");
const routerUsuarios = require("./routes/routes");
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());
routerUsuarios(app);

// Route configuration
// Example:
// const apiRoutes = require('./routes/api.routes');
// app.use('/api', apiRoutes);

// 404 handler
app.use((req, res, next) => {
    res.status(404).json({
        message: "Not found"
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message });
});

module.exports = app;
