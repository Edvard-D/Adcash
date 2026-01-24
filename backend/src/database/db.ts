import Database, { Database as DatabaseType } from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'prisma', 'dev.db');
const db: DatabaseType = new Database(dbPath);

try {
	db.exec(`
		CREATE TABLE IF NOT EXISTS influencers (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			name TEXT NOT NULL,
			email TEXT NOT NULL UNIQUE,
			country_code TEXT NOT NULL,
			created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
			updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
		);

		CREATE TABLE IF NOT EXISTS offers (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT NOT NULL,
			description TEXT NOT NULL,
			created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
			updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
		);

		CREATE TABLE IF NOT EXISTS offer_categories (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			name TEXT NOT NULL UNIQUE
		);

		CREATE TABLE IF NOT EXISTS offer_category_map (
			offer_id INTEGER NOT NULL,
			category_id INTEGER NOT NULL,

			PRIMARY KEY (offer_id, category_id),
			FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE,
			FOREIGN KEY (category_id) REFERENCES offer_categories(id) ON DELETE CASCADE
		);

		CREATE TABLE IF NOT EXISTS offer_payouts (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			offer_id INTEGER NOT NULL,
			influencer_id INTEGER,
			cpa_amount REAL DEFAULT 0,
			fixed_amount REAL DEFAULT 0,
			created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
			updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

			CHECK (cpa_amount > 0 OR fixed_amount > 0),

			FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE,
			FOREIGN KEY (influencer_id) REFERENCES influencers(id) ON DELETE CASCADE
		);

		CREATE TABLE IF NOT EXISTS offer_payout_overrides (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			offer_payout_id INTEGER NOT NULL,
			country_code TEXT NOT NULL,
			cpa_amount REAL NOT NULL,
			created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
			updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

			UNIQUE (offer_payout_id, country_code),
			
			FOREIGN KEY (offer_payout_id) REFERENCES offer_payouts(id) ON DELETE CASCADE
		);
	`);
} catch (error) {
	console.error('Error initializing database:', error);
	process.exit(1);
}

export default db;