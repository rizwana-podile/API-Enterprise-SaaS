# Environment & Security Configuration

| Variable | Description | Default |
|---|---|---|
| `PORT` | API listening port | `5000` |
| `NODE_ENV` | Runtime environment (`development`, `production`, `test`) | `development` |
| `MONGODB_URI` | MongoDB connection string | local MongoDB |
| `JWT_SECRET` | Signing secret for JWT tokens (required in production) | — |
| `CORS_ORIGINS` | Comma-separated allowed browser origins | `http://localhost:5173,http://localhost:3000` |
