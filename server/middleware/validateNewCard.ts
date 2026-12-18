import type { NextFunction, Request, Response } from "express";

export function validateNewCard(
    req: Request,
    res: Response, 
    next: NextFunction
) {
    // проверка
    if (typeof req.body.title !== "string" || !req.body.title.trim()) {
        res.status(400).json({ error: "Название не может быть пустым" });
        return;
    }

    next();
}