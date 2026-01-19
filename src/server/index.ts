import express, { Application, Request, Response, NextFunction } from 'express';
import propertyAgentRoutes from './routes/propertyAgent.routes.js';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
        return;
    }
    next();
});

app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

app.use('/api/property-agents', propertyAgentRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/', (req: Request, res: Response) => {
    res.json({
        message: 'Property Agent API',
        version: '1.0.0',
        endpoints: {
            health: 'GET /health',
            propertyAgents: {
                getAll: 'GET /api/property-agents',
                getById: 'GET /api/property-agents/:id',
                create: 'POST /api/property-agents',
                update: 'PUT /api/property-agents/:id',
                delete: 'DELETE /api/property-agents/:id'
            }
        }
    });
});

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.path} not found`
    });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error('Error:', err.message);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`API documentation available at http://localhost:${PORT}/`);
});
