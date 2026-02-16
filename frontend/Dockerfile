# Use official Node image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install 

# Copy remaining backend files
COPY . .

RUN npm run build
# Expose backend port
EXPOSE 5173

# Start the server
CMD ["npm", "run","preview"]
