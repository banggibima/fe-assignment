# Builder
FROM oven/bun:latest AS builder
WORKDIR /usr/src/app

# Copy package files first for caching
COPY package.json bun.lock ./

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build the Vite app
RUN bun run build

# Production
FROM oven/bun:latest AS production
WORKDIR /usr/src/app

# Copy built files from builder
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/package.json ./package.json

# Install serve globally to serve the build
RUN bun install -g serve

# Expose port
EXPOSE 3000

# Run the app
CMD ["serve", "-s", "dist", "-l", "3000"]
