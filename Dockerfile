FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-fund --no-audit
COPY . .
ENV VITE_BASE=/
ARG SITE_URL
ARG VITE_USDT_TRC20_ADDRESS
RUN npm run build && test -s dist/index.html && test -s dist/sitemap.xml

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80
