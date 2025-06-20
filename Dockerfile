FROM node:20 AS builder

WORKDIR /app

COPY . .

RUN yarn install
RUN yarn build

RUN rm -rf node_modules

RUN yarn install --production

FROM node:20 AS runtime

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/coin-cache ./dist/coin-cache
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/redirects.js ./redirects.js
COPY --from=builder /app/tempRedirects.js ./tempRedirects.js
COPY --from=builder /app/underscoreRedirects.js ./underscoreRedirects.js

ENV NODE_ENV=production
ENTRYPOINT [ "node", "server.js" ]
