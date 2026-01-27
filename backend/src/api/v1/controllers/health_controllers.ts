import { Request, Response, NextFunction } from 'express';

export const getHealth = (
	req: Request,
	res: Response
) => {
	res.status(200).send('Server is healthy');
};