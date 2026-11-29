export default function handler(req, res) {
  res.status(200).json({
    service: "SolCloud Backend",
    status: "online",
    host: "disconnected",
    message: "SolCloud API is working!"
  });
}
