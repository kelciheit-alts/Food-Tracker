FROM node:22.16.0

WORKDIR /web-app

COPY package.json package-lock.json ./

RUN npm install
RUN ls node_modules

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
