FROM node:20-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose Vite's port and run the development server
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
