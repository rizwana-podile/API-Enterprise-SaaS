# Multi-stage Dockerfile for NexusAPI Marketplace
FROM node:20-alpine AS base
WORKDIR /app

# Install backend dependencies
COPY backend/package*.json ./backend/
RUN cd backend && npm ci --only=production

# Install frontend dependencies and build
COPY frontend/package*.json ./frontend/
RUN cd frontend && npm ci
COPY frontend/ ./frontend/
RUN cd frontend && npm run build

# Final runtime image
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5050

COPY --from=base /app/backend ./backend
COPY --from=base /app/frontend/dist ./frontend/dist
COPY backend/ ./backend/
COPY package*.json ./

EXPOSE 5050
CMD ["node", "backend/src/server.js"]