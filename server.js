    const express = require('express');
    const cors = require('cors');
    require('dotenv').config();

    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(express.static('public'));

    // Import routes
    const kamarRoutes = require('./routes/kamar');
    app.use('/api', kamarRoutes);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
