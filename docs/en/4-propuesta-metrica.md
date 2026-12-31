# 🔧 Stage 2.2: Custom Metric Proposal

<div align="center">

[⬅️ Previous: Stage 2.1](./3-grafana-dashboard-base.md) | [🏠 Home](./README.md) | [➡️ Next: Stage 3](./5-analisis-dashboard.md)

</div>

---

<!-- Timer Component -->
<link rel="stylesheet" href="../assets/css/timer.css">
<div id="stage-timer" data-stage-id="etapa2-2" data-stage-name="Stage 2.2: Custom Metric Proposal"></div>
<script src="../assets/js/stage-timer.js"></script>

---

## 🎯 Objective

In this stage you will analyze the internal behavior of the URL shortening service and propose a **custom metric** that complements the metrics already exposed at the `/actuator/prometheus` endpoint.

This metric must not be a copy of the existing ones, but a metric that **makes sense for the domain of the application** and its real behavior.

---

## 📋 Building your Custom Metric

### 2.2.1 Review the Functionality of the Application

Inside the project you will find the class: `UrlShortenerService (package com.telemetry.urlshortener.service)`

This class implements the main logic of the URL shortener, including:

- The creation of short URLs  
- The retrieval of stored URLs  
- In-memory storage  

In addition, this same class defines an **example Counter** (`dummyCounter`), which serves only as a reference to understand where and how metrics are integrated into the service, but **does not provide useful information** about the real state of the application.

Your task is to analyze this class to identify a behavior that is not being measured and that would be valuable to monitor from an observability point of view.

---

### 2.2.2 Identify a Relevant Behavior to Measure

Observe how the service works and think:

**What important event happens inside the application that is not yet being measured?**

Once you have chosen an interesting behavior, document in your logbook:

1. **Name of the metric.**  
2. **What type of metric would be appropriate**  
   - *Counter* if it counts events
   - *Gauge* if it measures states
3. **What behavior it measures.**  
4. **Why it is relevant to the system.**  

---

### 2.2.3 Implement the Metric in the Code

> You must instrument your metric inside `UrlShortenerService`, following the pattern of the existing `dummyCounter`.

General instructions:

1. In `UrlShortenerService`, declare the metric as a final attribute, using the `MeterRegistry` injected in the constructor.  
2. Register it using the corresponding builder (Counter, Gauge, Timer, etc.).  
3. Place the call to the `.increment()`, `.record()` or equivalent method **exactly at the point of the logical flow where your metric makes sense**.  
4. Use labels if you think they add value (optional).

When you finish, deploy the application again and verify that your metric appears at: `http://{Public-DNS}/actuator/prometheus`. (Remember the process used in Stage 1 - Environment Setup)

---

### 2.2.4 Define How You Would Visualize It in Grafana

Once you have the metric, you must think about how it would be visualized.

### Answer in your logbook:

1. **What type of panel would you use in Grafana?**  
   - Time series  
   - Gauge  
   - Stat  
   - Bar chart  

2. **What PromQL query are you going to use?**
   Experiment with the query builder in Grafana, and state the resulting query
   for the behavior you want to visualize.  
   

3. **What is the purpose of the visualization?**
Provide an interpretation in words of the purpose of the visualization

---

### 2.2.5 Add the Panel to your Dashboard

Using the metric, create **one panel** in Grafana that represents the new visualization.

Instructions:

1. Open your dashboard.  
2. Select **Add panel**.  
3. Use your metric to create the query.  
4. Adjust:
   - Descriptive title  
   - Visualization type  
   - Units  
   - Limits or colors if applicable  

---

Include a screenshot of the panel in your logbook.

---

## ✅ Verification

**Make sure you have completed:**
- ☑️ Analysis of the behavior of the service
- ☑️ Metric proposal documented in your logbook
- ☑️ Implementation of the metric in the Java code
- ☑️ Verification at the `/actuator/prometheus` endpoint
- ☑️ Panel created in Grafana with your metric

> **💡 Reflection:** Domain metrics are more valuable than generic technical metrics, because they reflect the specific behavior of your business.

---

## 📍 Next Steps

With your custom metric implemented and visualized, it is time to analyze the behavior of the system and detect anomalies.

---

<div class="finish-stage-container">
  <button id="finish-stage-btn" class="finish-stage-btn" data-next-url="./5-analisis-dashboard">
    ✅ Finish Stage and Continue ➡️
  </button>
  <p class="finish-stage-info">
    💾 When you click, your time will be saved automatically and you will continue to the next stage
  </p>
</div>

---
