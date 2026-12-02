import express from 'express';

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

// Health endpoint confirms that the API process is running.
app.get('/api/v1/health', (_request, response) => {
  response.status(200).json({
    success: true,
    data: {
      service: 'SmartRail API',
      status: 'healthy',
    },
  });
});

export default app;
