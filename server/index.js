const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Multer Storage for Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    },
});

const upload = multer({ storage });

const { processDocument, getAnswer } = require('./rag');

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'AI Support Agent Server is running' });
});

// Upload Endpoint
app.post('/api/upload', upload.single('file'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
        const result = await processDocument(req.file.path);
        res.json({ message: 'Document processed successfully', details: result });
    } catch (error) {
        res.status(500).json({ error: 'Failed to process document', details: error.message });
    }
});

// Query Endpoint
app.post('/api/chat', async (req, res) => {
    const { message, history } = req.body;
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        const answer = await getAnswer(message, history);
        res.json({ answer });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get answer', details: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
