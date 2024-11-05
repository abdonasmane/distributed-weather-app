# Starting the Containers

## Important Notice: Create `.env` File

Before starting the application, make sure to create a `.env` file in the `backend/meteo-backend` directory with the following content:

```bash
OPENWEATHER_API_KEY=api-key-received-by-mail
```

#### This API key is required for the backend to run correctly.

## Run app

### Important Notice: Create `.env` File

Before starting the application, make sure to create a `.env` file in the root of the project directory with the following content:

```bash
MONGO_INITDB_ROOT_USERNAME=root
MONGO_INITDB_ROOT_PASSWORD=<password-of-root>
MONGO_INITDB_DATABASE_USER=mongouser
MONGO_INITDB_DATABASE_PASSWORD=<password-of-mongouser>
MONGO_INITDB_DATABASE=mydatabase
```

1. Build and run the app container:
   ```bash
   docker-compose up --build
   ```
2. Stop with Ctrl+C and run this cmd to remove the containers:
   ```bash
   docker-compose down
   ```

## Access the Application

- Frontend: [http://localhost:80/](http://localhost:80/)
