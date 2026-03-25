const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');

// Initialize Firebase Admin (uses default application credentials in Cloud Run)
admin.initializeApp();

const app = express();
app.use(cors());
app.use(express.json());

// Auth Middleware: Verify Firebase ID Token
const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).send('Unauthorized: No token provided');
    }
    const idToken = authHeader.split('Bearer ')[1];
    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        req.user = decodedToken;
        next();
    } catch (error) {
        return res.status(403).send('Unauthorized: Invalid token');
    }
};

/**
 * GET /api/status
 * Returns the overarching status for the authenticated client.
 */
app.get('/api/status', authenticate, async (req, res) => {
    try {
        const clientId = req.user.uid;
        const db = admin.firestore();
        const clientDoc = await db.collection('clients').doc(clientId).get();
        
        if (!clientDoc.exists) {
            return res.status(404).send('Client not found');
        }

        res.json({ status: clientDoc.data().status, phase: clientDoc.data().currentPhase });
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
});

/**
 * POST /api/upload-url
 * Generates a signed URL for direct-to-cloud-storage uploads.
 */
app.post('/api/upload-url', authenticate, async (req, res) => {
    try {
        const { filename, contentType } = req.body;
        const clientId = req.user.uid;
        const bucketName = process.env.CLOUD_STORAGE_BUCKET;
        const bucket = admin.storage().bucket(bucketName);
        
        const file = bucket.file(`clients/${clientId}/uploads/${filename}`);
        const [url] = await file.getSignedUrl({
            version: 'v4',
            action: 'write',
            expires: Date.now() + 15 * 60 * 1000, // 15 minutes
            contentType: contentType
        });

        res.json({ uploadUrl: url });
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to generate upload URL');
    }
});

/**
 * POST /api/ai/summarize
 * STUB: Trigger Vertex AI to summarize form responses.
 */
app.post('/api/ai/summarize', authenticate, async (req, res) => {
    // TODO: Integrate actual Vertex AI SDK logic here.
    const mockSummary = "Vertex AI Stub: The client needs a complete visual identity and real estate copy.";
    res.json({ summary: mockSummary });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Legal Consulting OS Portal API listening on port ${PORT}`);
});
