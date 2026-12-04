# MP098 web UI  ->  docker build -t mp098-web:1.0 web/
FROM node:26-slim AS build
WORKDIR /web
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM node:26-slim
ARG GIT_SHA=dev
LABEL org.opencontainers.image.source="https://github.com/testing-archit/tiffin-relay-delivery-time" \
      org.opencontainers.image.title="mp098-web" \
      org.opencontainers.image.description="MP098 tiffin relay dispatcher UI (Next.js)" \
      org.opencontainers.image.revision=$GIT_SHA \
      org.opencontainers.image.version="1.0"
WORKDIR /web
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
# address of the FastAPI service; overridden in Kubernetes
ENV API_URL=http://localhost:8000
COPY --from=build /web/.next/standalone ./
COPY --from=build /web/.next/static ./.next/static
COPY --from=build /web/public ./public
USER node
EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=3 \
  CMD ["node", "-e", "fetch('http://localhost:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]

CMD ["node", "server.js"]
