import db from "../../../database/db.js";

export const createInfluencer = (
	name: string,
	email: string,
	countryCode: string
): number => {
	const result = db.prepare(`
		INSERT INTO influencers (name, email, country_code, created_at, updated_at)
		VALUES (?, ?, ?, datetime('now'), datetime('now'))
	`).run(name, email, countryCode);

	return result.lastInsertRowid as number;
}

// The rest of the service is not implemented as it was specified in the task description
// that only the "offer" endpoints are to be implemented.