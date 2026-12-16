# Use official lightweight Node.js LTS image
FROM node:22-alpine

# Setting a description of the image
LABEL org.opencontainers.image.description="NodeJS orders API for GitOps"

# Set working directory inside the container
WORKDIR /usr/src/app

# Set production environment
ENV NODE_ENV=production

# Copy dependency manifests first for better Docker layer caching
COPY package*.json server.js ./

# Install only production dependencies (skips supertest)
RUN npm ci --omit=dev

# Copy the rest of the application source code
COPY src/ ./src/

# Run as non-root user for security
USER node

# Expose the application port
EXPOSE 3000

# Run node directly (not via npm) so SIGTERM reaches server.js properly
CMD ["node", "server.js"]
