FROM node:22-alpine AS build
ENV CI=true
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --ignore-scripts
COPY . .
RUN pnpm build

FROM node:22-alpine AS run
ENV CI=true
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
RUN corepack enable && pnpm config set onlyBuiltDependencies '["esbuild","mongodb-memory-server"]' --location=project
EXPOSE 3000
CMD ["node", "dist/index.js"]
