import express from 'express';
import cors from 'cors';
import "dotenv/config";
import connectDB from './configs/db.js';
import userRouter from './routes/userRoutes.js';
import resumeRouter from './routes/resumeRoutes.js';
import aiRouter from './routes/aiRoutes.js';
import { configureSecurity } from './middlewares/security.js';
import errorHandler from './middlewares/errorHandler.js';
const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB but don't block the server startup
connectDB().then(() => console.log("MongoDB connection initialized")).catch(err => console.error("MongoDB failed to connect:", err));


// Configure CORS: use `CORS_ORIGIN` env (comma-separated) in production, default allow all for local dev
const corsOrigin = process.env.CORS_ORIGIN || '*';
const corsOptions = corsOrigin === '*' ? {} : { origin: corsOrigin.split(',') };
app.use(cors(corsOptions));
app.use(express.json());

// Apply security configurations
configureSecurity(app);


app.get('/', (req, res) => {
  res.send('Resume Builder API is running');
});

app.use('/api/users', userRouter);
app.use('/api/resumes', resumeRouter);
app.use('/api/ai', aiRouter);
// Centralized error handler
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
