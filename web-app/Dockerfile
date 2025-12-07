FROM node:22.16.0

WORKDIR /web-app

# Copy only package files first to leverage Docker cache
COPY package.json ./

# Install dependencies (including Vite)
RUN npm install
RUN ls node_modules

# Now copy the rest of your code
COPY . .

# Optional: switch to non-root user for safety
# USER node

EXPOSE 3000

CMD ["npm", "run", "dev"]
