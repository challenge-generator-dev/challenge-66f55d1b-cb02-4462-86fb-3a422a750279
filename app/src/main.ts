import { loadConfig } from './config/env';
import { createContainer } from './config/container';
import { createApp } from './app';

async function main() {
    try {
        const config = loadConfig();
        const container = createContainer();
        const app = createApp(container);

        const server = app.listen(config.port, () => {
            console.log(`Server running on http://localhost:${config.port}`);
        });

        // Handle graceful shutdown
        process.on('SIGTERM', () => {
            console.log('SIGTERM received. Shutting down gracefully...');
            server.close(() => {
                console.log('Server closed');
                process.exit(0);
            });
        });

        process.on('SIGINT', () => {
            console.log('SIGINT received. Shutting down gracefully...');
            server.close(() => {
                console.log('Server closed');
                process.exit(0);
            });
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

main();