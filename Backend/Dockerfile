FROM node:18-alpine

# Install OpenSSL and PostgreSQL client for Prisma
RUN apk add --no-cache openssl postgresql-client

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate

# Make start script executable
COPY start.sh ./
RUN chmod +x start.sh

EXPOSE 3001

CMD ["./start.sh"]

