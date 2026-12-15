FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY painted-roster.js field-kit.js expedition.js sites.js sheets.json sheets-arena.json mastery.js grimoire.json mods.js bolt-designs.js seal-designs.js polish*.js ./
COPY schools.js server.js inscription.js sim.js combat.js baked.json catalog.json models-*.js index.html ./
COPY plates/ ./plates/
COPY surface/ ./surface/
USER node
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.js"]
