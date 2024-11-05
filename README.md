# Starting the Containers

## Important Notice: Create `.env` File

Before starting the application, make sure to create a `.env` file in the `backend/meteo-backend` directory with the following content:

```bash
OPENWEATHER_API_KEY=api-key-received-by-mail
```

#### This API key is required for the backend to run correctly.

## Frontend+Backend

1. Build and run the app container:
   ```bash
   docker-compose up --build
   ```
2. Stop with Ctrl+C and run this cmd to remove the containers:
   ```bash
   docker-compose down
   ```

## Backend

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Build and run the backend container:
   ```bash
   docker build -t meteo-backend .
   docker run --rm --name backend-container -p 3000:3000 meteo-backend
   ```

## Frontend

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Build and run the frontend container:
   ```bash
   docker build -t meteo-frontend .
   docker run --rm --name frontend-container -p 5173:5173 meteo-frontend
   ```

## Access the Application

- Frontend: [http://localhost:5173/](http://localhost:5173/)
- Backend: [http://localhost:3000/](http://localhost:3000/)
