# 1. Base image: small Node.js image (alpine = tiny Linux)
FROM node:20-alpine

# 2. All following commands run inside /app in the image
WORKDIR /app

# 3. Copy ONLY the dependency files first.
#    Docker caches each layer, so this layer (and npm ci) is reused
#    until package.json or package-lock.json change.
COPY package*.json ./
RUN npm ci --omit=dev

# 4. Now copy the source code. Code changes often, so it comes after dependencies.
COPY . .

# 5. Configuration through environment variables
ENV NODE_ENV=production \
    PORT=3000

# Documentation only: tells people which port the app uses
EXPOSE 3000

# 6. Security: do not run as root inside the container
USER node

# 7. Docker will mark the container "unhealthy" if this check fails
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1

# 8. The command that starts the app
CMD ["node", "server.js"]
