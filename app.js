import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import bodyParser from 'body-parser';
import swaggerUi from 'swagger-ui-express';
import { fileURLToPath } from 'url';

import routes from './src/routes/index.js';
import { errorHandler } from './src/utils/response.handler.js';
import { swaggerSpec } from './src/config/swagger.config.js';

const app = express();

app.use(cors('*'));
app.use(morgan('dev'));

// Parse JSON
app.use(bodyParser.json());

// ---------------------------
// SWAGGER DOCUMENTATION
// ---------------------------
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'API Documentation',
}));

// ---------------------------
// ROUTES
// ---------------------------

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the API',
        docs: 'Visit /api-docs for documentation'
    });
});

app.use('/api', routes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested endpoint does not exist on the server.'
    });
});

// GLOBAL ERROR HANDLER
app.use(errorHandler);

export default app;
