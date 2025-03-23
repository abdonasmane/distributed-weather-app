# **Running the Application Locally 🚀**  

1. Ensure you have a **`.env` file** at the root of the project.  
2. Navigate to the project's root directory:  
   ```sh
   cd /path/to/project
   ```
3. Start the application:  
   ```sh
   docker compose up --build
   ```
   *(Use `docker-compose up --build` if you’re not using Docker Desktop.)*  
4. Wait for all containers to start **+ an additional 2-3 minutes** for Kafka to complete its setup.  
5. Access the application:  
   - **Locally**: [http://localhost:80](http://localhost:80)  

---  

# **Deploying on Google Cloud (GCP) 🌐**  

A detailed guide is included in the report if you wish to deploy on GCP using your own Git repository and credentials.  

To deploy from our repository, follow these steps:  

1. **Trigger the pipeline manually** from our Git repository (**~12 min**).  
2. **Access the application**:  
   - 🌍 **Frontend**: `http://FRONTEND_PUBLIC_IP:80` *(Check the deploy job logs for the IP address)*  
   - 📊 **Grafana Monitoring**: `http://MONITORING_PUBLIC_IP:80` *(Check the deploy job logs for the IP address)*  
   - 🔥 **Locust Load Testing**: `http://BACKEND_PUBLIC_IP:8089` *(Check the deploy job logs for the IP address)*  

---  

# **Monitoring with Grafana 📊**  

## **1️⃣ Accessing the Grafana Dashboard**  
- **Locally**: [http://localhost:3002](http://localhost:3002)  
- **On Cloud**: `http://monitoring_machine_ip:80`  

## **2️⃣ Logging into Grafana**  
- **Username**: `admin`  
- **Password**: `admin`  
- If prompted to change the password, click **Skip**.  

## **3️⃣ Navigating the Dashboards**  
- Open **Dashboards** from the left menu.  
- Select a dashboard based on the service to monitor (Kafka, MongoDB, cAdvisor, etc.).  

## **4️⃣ Multi-Machine Monitoring (Cloud)**  
- If running on the cloud, switch between different machines using the dropdown menu at the top.  
- **Node Exporter** is available on most machines to track **CPU, RAM, and system resource usage**.  

---  

# **Load Testing with Locust 🏎️**  

## **1️⃣ Accessing Locust Web Interface**  
- **Locally**: [http://localhost:8089](http://localhost:8089)  
- **On Cloud**: `http://BACKEND_PUBLIC_IP:8089`  

## **2️⃣ Configuring the Load Test**  
- Do **not** change the **host address**.  
- Set the following parameters:  
  - **Number of simulated users**: `500` *(Recommended, but avoid excessive requests to prevent OpenWeather API rate limits.)*  
  - **Users spawned per second**: `10`.  

## **3️⃣ Viewing Metrics in Grafana**  
- Open the Grafana dashboard again.  
- Monitor the real-time performance metrics.  

🚀 Your application is now deployed and fully monitored! 🎯