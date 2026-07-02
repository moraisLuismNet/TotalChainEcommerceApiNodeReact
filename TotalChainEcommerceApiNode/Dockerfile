# Dockerfile for Node.js backend
FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Expose port (ensure this matches your PORT env var)
EXPOSE 5000

# Start the application
CMD ["npm", "run", "dev"]