export default function handler(req, res) {
  res.status(200).json({
    backend: "online",
    host: "disconnected",
    session: null,
    mode: "starter"
  });
}
