# syntax=docker/dockerfile:1.7

FROM node:26.15.0-alpine3.24@sha256:5ad993aa6dbdfde1ee44f2e9d3cfba127e9985815965d4269b7ade77b54a8392 AS build
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
RUN npm run build

FROM nginx:1.30.9-alpine3.24-slim@sha256:42e4bf30f03dc544d9e7d5e3c09bb8eb7dea1e72f6892c9f828474c8d8e2ec84 AS runtime
ARG GIT_SHA=unknown
LABEL org.opencontainers.image.title="ravithapa.com" \
      org.opencontainers.image.revision="${GIT_SHA}"
RUN apk upgrade --no-cache
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /srv
# nginx user, as a number for runAsNonRoot
USER 101:101
EXPOSE 8080
# skip the entrypoint scripts, they edit config at startup
ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
