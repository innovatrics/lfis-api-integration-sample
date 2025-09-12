import express, { type Request, type Response } from "express";
import { lfisClient } from "./lib/lfis-client";

const app = express();

app.use(express.json({ limit: "20mb" }));
const port = process.env.PORT || 3000;

app.get("/", (_: Request, res: Response) => {
	res.type("application/json");
	res.send({ message: "Hello World!" });
});

// Healthcheck & upstream version
app.get("/health", async (_, res) => {
	try {
		const versionList = await lfisClient.api.v1VersionList();
		res.json({ ok: versionList.status === 200, data: versionList.data });
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// ---- Watchlist management ----

// List watchlists
app.get("/watchlists", async (_, res) => {
	try {
		const { status, data } = await lfisClient.api.v1WatchlistsList();
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Create watchlist
app.post("/watchlists", async (req, res) => {
	try {
		const body = req.body; // expects WatchlistCreateRequest fields
		const { status, data } = await lfisClient.api.v1WatchlistsCreate(body);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Get watchlist by id
app.get("/watchlists/:id", async (req, res) => {
	try {
		const { status, data } = await lfisClient.api.v1WatchlistsDetail(
			req.params.id,
		);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Delete watchlist
app.delete("/watchlists/:id", async (req, res) => {
	try {
		await lfisClient.api.v1WatchlistsDelete(req.params.id);
		res.status(204).send();
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// ---- Watchlist member CRUD ----

// List members of a specific watchlist
app.get("/watchlists/:watchlistId/watchlist-members", async (req, res) => {
	try {
		const { status, data } =
			await lfisClient.api.v1WatchlistsWatchlistMembersList(
				req.params.watchlistId,
			);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Create member
app.post("/watchlist-members", async (req, res) => {
	try {
		const { status, data } = await lfisClient.api.v1WatchlistMembersCreate(
			req.body,
		);

		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Read member
app.get("/watchlist-members/:id", async (req, res) => {
	try {
		const { status, data } = await lfisClient.api.v1WatchlistMembersDetail(
			req.params.id,
		);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Upsert member
app.put("/watchlist-members", async (req, res) => {
	try {
		const { status, data } = await lfisClient.api.v1WatchlistMembersUpdate(
			req.body,
		);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Delete member
app.delete("/watchlist-members/:id", async (req, res) => {
	try {
		await lfisClient.api.v1WatchlistMembersDelete(req.params.id);
		res.status(204).send();
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Link members to a watchlist
app.post("/watchlists/link-members", async (req, res) => {
	try {
		const { status, data } =
			await lfisClient.api.v1WatchlistMembersLinkToWatchlistCreate(req.body);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// Unlink members from a watchlist
app.post("/watchlists/unlink-members", async (req, res) => {
	try {
		const { status, data } =
			await lfisClient.api.v1WatchlistMembersUnlinkFromWatchlistCreate(
				req.body,
			);
		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

// ---- 1:N Identification ----
// Accepts a JSON body with base64 encoded image in `req.body.image.data`
// Required: watchlistIds: string[]
app.post("/identify", async (req, res) => {
	try {
		if (!req.body?.image.data) {
			return res.status(400).json({
				error: 'Provide image file under field "image"."data"',
			});
		}

		const watchlistIds =
			req.body.watchlistIds || (Array.isArray(req.body) ? req.body : null);

		const wlIds = Array.isArray(watchlistIds)
			? watchlistIds
			: typeof watchlistIds === "string"
				? [watchlistIds]
				: [];
		if (wlIds.length === 0) {
			return res
				.status(400)
				.json({ message: "watchlistIds is required (array of strings)" });
		}

		const threshold =
			req.body.threshold != null ? Number(req.body.threshold) : undefined;
		const maxResultCount =
			req.body.maxResultCount != null
				? Number(req.body.maxResultCount)
				: undefined;

		const { status, data } = await lfisClient.api.v1WatchlistsSearchCreate({
			image: {
				data: req.body.image.data,
			},
			watchlistIds: wlIds,
			threshold,
			maxResultCount,
			faceDetectorResourceId: req.body.faceDetectorResourceId,
			templateGeneratorResourceId: req.body.templateGeneratorResourceId,
			faceValidationMode: req.body.faceValidationMode,
		});

		res.status(status).json(data);
	} catch (error) {
		res.status(500).json({ message: "Unknown error", error });
	}
});

app.listen(port, () => {
	console.log(`Server running at http://localhost:${port}`);
});
