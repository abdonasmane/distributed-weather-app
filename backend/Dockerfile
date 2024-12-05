# Use the official Node.js image as the base for running a Node.js application
FROM node:18-alpine

# Set the working directory within the container to /app
# This directory will be created if it doesn’t exist and used for all subsequent commands
WORKDIR /app


# Install curl and other dependencies (Alpine is minimal, so we need to add curl)
RUN apk add --no-cache curl bash

# Copy only the package files to the working directory
# This allows Docker to cache dependencies and avoid re-installing them unless these files change
COPY meteo-backend/package*.json ./

# Install the dependencies specified in package.json
# This populates the /app/node_modules directory with the required packages
RUN npm install

# Copy the entire backend source code into the container
# This includes application code, configuration files, and other assets
COPY meteo-backend/ .

# Download the wait-for-it.sh script from the correct raw URL
RUN curl -sSL https://raw.githubusercontent.com/vishnubob/wait-for-it/master/wait-for-it.sh -o /usr/local/bin/wait-for-it.sh

# Make the wait-for-it script executable
RUN chmod +x /usr/local/bin/wait-for-it.sh

# Expose port 3000, assuming the backend server listens on this port
# Adjust if the backend server uses a different port
EXPOSE 3000

# # Set the default command to start the Node.js application
# # This runs the backend server using the start script defined in package.json
# CMD ["npm", "start"]
# Set the default command to start the Node.js application, using wait-for-it
CMD /usr/local/bin/wait-for-it.sh kafka:9092 mongodb:27017 --timeout=90 -- npm start
