import express, { Request, Response } from "express";
import { lfisClient } from "./lib/lfis-client";

const app = express();
const port = process.env.PORT || 3000;

lfisClient;

app.get("/", (req: Request, res: Response) => {
	res.type("application/json");
	res.send({ message: "Hello World!" });
});

app.listen(port, () => {
	console.log(`Server running at http://localhost:${port}`);
});
