import app from './index.js';
import { seedDatabase } from './database/seed.js';

const PORT = process.env.PORT || 3000;

async function startServer() {
	try {
		await seedDatabase();

		app.listen(PORT, () => {
			console.log(`Server is running on http://localhost:${PORT}`);
		});
	} catch (error) {
		console.error('Failed to start server:', error);
		process.exit(1);
	}
}

startServer();