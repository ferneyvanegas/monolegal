FROM node:22-alpine AS build
ENV CI=true
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --ignore-scripts
COPY . .
RUN pnpm build

FROM nginx:alpine AS run
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
