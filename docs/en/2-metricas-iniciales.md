# 📊 Stage 2: Metrics Configuration and Exploration

<div align="center">

[⬅️ Previous: Stage 1](./1-preparacion_ambiente-noidp.md) | [🏠 Home](./README.md) | [➡️ Next: Stage 2.1](./3-grafana-dashboard-base.md)

</div>

---

<!-- Timer Component -->
<link rel="stylesheet" href="../assets/css/timer.css">
<div id="stage-timer" data-stage-id="etapa2" data-stage-name="Stage 2: Initial Metrics"></div>
<script src="../assets/js/stage-timer.js"></script>

---

## 🎯 Objective

Analyze the metrics exposed by the Java application and verify that Prometheus is collecting them.

---

## Context

The application you just obtained is a REST API for shortening URLs. Its main use cases are:

1. Generate a short code for an original URL.
2. Redirect to the original URL from a short code.
3. List all the URLs stored in memory.


## 📋 Instructions

### 1️⃣ Generate Activity in the Application
Before looking at the metrics, you must generate traffic to the application to produce initial data and logs.

1. Open your browser and go to the main endpoint of the application: `http://{Public-DNS}/`

2. Send several requests to different routes of the API. The available endpoints are:

    1. **`GET /api/`**  
    - **Description:** Returns the general status of the service.  
    - **Example:**  
        ```
        curl http://{Public-DNS}/api/
        ```

    2. **`POST /api/shorten`**  
    - **Description:** Creates a shortened URL from a JSON with the original URL.  
    - **Expected input:**
        ```json
        {
        "url": "https://example.com",
        "customCode": "optional"
        }
        ```
    - **Example:**  
        ```
        curl -X POST http://{Public-DNS}/api/shorten \
        -H "Content-Type: application/json" \
        -d '{"url": "https://google.com"}'
        ```

    3. **`GET /api/{shortCode}`**  
    - **Description:** Redirects to the original URL associated with a short code.   
    - **Example:**  
        ```
        curl -I http://{Public-DNS}/api/abc123
        ```

    4. **`GET /api/urls`**  
   - **Description:** Returns all the URLs stored in memory.  
   - **Example:**  
     ```
     curl http://{Public-DNS}/api/urls
     ```

---

3. Wait a few seconds for the metrics to be updated in the Prometheus endpoint

---

### 2️⃣ Explore the Metrics Exposed by the Application

The Java microservice exposes its metrics in Prometheus format through the `/actuator/prometheus` endpoint. These metrics reflect different aspects of the application's behavior, such as performance, latency and errors.

1. Open the metrics endpoint in your browser: `http://{Public-DNS}/actuator/prometheus`. You should see something like what is shown in the following image:
![Metrics endpoint](../resources/metricas-iniciales/metricpath.png)

*Annotations: "Metric: http_server_requests_seconds", "Metric type: summary", "Labels (optional) - groupings", "Metric value".*

The image highlights the different elements that Prometheus exposes for each metric, such as its name, type, labels, value and description.


2. Examine the content of the endpoint and look for metrics related to:
- Number of HTTP requests
- Latency or duration of requests
- HTTP status codes
- Memory or CPU usage

3. In your lab logbook:

   - Select two relevant metrics and describe what information they provide about the system.
     - State what type of metric each one is (gauge, counter, histogram, summary)
     - What other metrics could it be related to (if applicable)? For example, an increase in requests could influence CPU usage
     - In which scenarios can this metric help?
     - Which labels are used to group the data (if applicable)?

---

## ✅ Verification

**Make sure you have:**
- ☑️ Generated traffic to all the API endpoints
- ☑️ Accessed the `/actuator/prometheus` endpoint
- ☑️ Identified at least 2 relevant metrics
- ☑️ Documented the analysis in your logbook

> **💡 Tip:** The metrics you select will help you create visualizations in the next stage.

---

## 📍 Next Steps

Now that you understand the metrics exposed by the application, it is time to visualize them in Grafana.

---

<div class="finish-stage-container">
  <button id="finish-stage-btn" class="finish-stage-btn" data-next-url="./3-grafana-dashboard-base">
    ✅ Finish Stage and Continue ➡️
  </button>
  <p class="finish-stage-info">
    💾 When you click, your time will be saved automatically and you will continue to the next stage
  </p>
</div>

---
