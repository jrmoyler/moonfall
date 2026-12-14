FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY server.js sim.js combat.js baked.json catalog.json index.html ./
COPY surface/ ./surface/
USER node
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.js"]
