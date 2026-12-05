FROM node:24.23-slim

WORKDIR /src

COPY . .

ENV TZ="Europe/Moscow"

RUN yarn install

ENV HOST=0.0.0.0
ENV PORT=3000

CMD [ "npm", "run", "serve" ]