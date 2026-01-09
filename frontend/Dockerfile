FROM node:20-alpine

WORKDIR /app

# Copy package.json saja dulu agar build lebih cepat (caching)
COPY package*.json ./
RUN npm install

# Copy semua file project
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]