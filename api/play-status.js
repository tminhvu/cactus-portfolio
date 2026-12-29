const ALLOWED_IDS = new Set([
	"com.tminhvu.aiphotracking",
	"com.tminhvu.pomodoro",
	"com.tminhvu.moneytracker",
	"com.tminhvu.pricecal",
]);

module.exports = async function handler(req, res) {
	const id = typeof req.query?.id === "string" ? req.query.id.trim() : "";

	if (!ALLOWED_IDS.has(id)) {
		res.status(400).json({ live: false, error: "Invalid app id" });
		return;
	}

	const url = `https://play.google.com/store/apps/details?id=${encodeURIComponent(id)}`;
	let live = false;

	try {
		const response = await fetch(url, {
			method: "HEAD",
			redirect: "follow",
			headers: {
				"user-agent":
					"Mozilla/5.0 (compatible; PortfolioPlayCheck/1.0; +https://tminhvu.vercel.app)",
			},
		});
		live = response.ok;
	} catch (_) {
		live = false;
	}

	res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=86400");
	res.status(200).json({ id, live });
};
