# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app


# Install curl and other dependencies (Alpine is minimal, so we need to add curl)
RUN apk add --no-cache curl bash

# Copy package.json and package-lock.json to the container
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Copy the rest of the application files to the container
COPY . .

# Download the wait-for-it.sh script from the correct raw URL
RUN curl -sSL https://raw.githubusercontent.com/vishnubob/wait-for-it/master/wait-for-it.sh -o /usr/local/bin/wait-for-it.sh

# Make the wait-for-it script executable
RUN chmod +x /usr/local/bin/wait-for-it.sh

# Expose the port the app runs on (e.g., 3000)
EXPOSE 3001


# # Define the command to run the server
# CMD ["node", "fetch-weather-server.js"]

# Set the default command to start the Node.js application, using wait-for-it
CMD /usr/local/bin/wait-for-it.sh kafka:9092 --timeout=90 -- node fetch-weather-server.js