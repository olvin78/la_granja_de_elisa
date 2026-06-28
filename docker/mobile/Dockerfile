FROM node:20-alpine

WORKDIR /app

COPY mobile/package.json /app/package.json
RUN npm install

COPY mobile /app
