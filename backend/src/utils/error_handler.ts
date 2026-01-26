import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/api_error';

export const errorHandler = (
	err: Error,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	if (err instanceof ApiError) {
		return res.status(err.statusCode).json({
			message: err.message,
			details: err.details || undefined,
		});
	}

	console.error(err);
	res.status(500).json({ message: 'Internal Server Error' });
}