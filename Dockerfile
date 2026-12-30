# Imagen de la landing: archivos estáticos servidos por nginx, sin Node.
#   docker build -t versori-stock-landing .
FROM node:24-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && rm -f dist/descargas.dev.json

FROM nginx:1.30.9-alpine
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist /srv/landing
USER nginx
EXPOSE 8080
