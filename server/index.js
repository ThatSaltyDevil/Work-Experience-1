const path = require("path");
const express = require("express");
const { sendToSupport } = require("./support");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
  }),
);

app.post("/contact", async (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const message = (req.body.message || "").trim();
  const honeypot = (req.body.honeypot || "").trim();
  const formLoadedAt = Number(req.body.formLoadedAt);
  const timeSinceFormLoaded = Date.now() - formLoadedAt;
  const isSpam = Boolean(honeypot?.trim()) || timeSinceFormLoaded < 3000;
console.log(isSpam)

  if (isSpam) {
    return res.status(400).json({ ok: true });
  }

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({
        ok: false,
        error: "Please fill in your name, email and message.",
      });
  }

  await sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
