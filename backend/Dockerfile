FROM node:18

WORKDIR /backend

COPY package.json package-lock.json ./

RUN npm install

COPY src ./src

EXPOSE 8000
CMD ["npm", "start"]
