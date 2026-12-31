# 📈 Stage 2.1: Creating the Base Dashboard in Grafana

<div align="center">

[⬅️ Previous: Stage 2](./2-metricas-iniciales.md) | [🏠 Home](./README.md) | [➡️ Next: Stage 2.2](./4-propuesta-metrica.md)

</div>

---

<!-- Timer Component -->
<link rel="stylesheet" href="../assets/css/timer.css">
<div id="stage-timer" data-stage-id="etapa2-1" data-stage-name="Stage 2.1: Base Dashboard in Grafana"></div>
<script src="../assets/js/stage-timer.js"></script>

---

## 🎯 Objective

Build a Grafana dashboard to visualize and analyze the metrics collected by Prometheus and the logs processed by Loki, understanding how they reflect the behavior of the system in terms of performance, latency and errors.

---

## 1️⃣ Accessing and Configuring Grafana

1. Open the Grafana web interface at `http://{Public-DNS}:3000`

### Configuring the data sources
1. Go to the data sources tab in the left-hand panel
![Data sources](../resources/grafana-inicial/datasources.png)

2. Click `Add data source` and select `Prometheus`

3. Configure the Prometheus URL using `http://prometheus:9090`; the other fields can keep their default values.
![Prometheus data source](../resources/grafana-inicial/prometheusDs.png)

4. Then click `Save & test`; you should see a message like the following

![Successful connection](../resources/grafana-inicial/prometheus-conf.png)

5. Follow the same steps to configure the `Loki` data source. Make sure you select the `Loki` integration and use the following URL: `http://loki:3100`


## 📋 Building the Dashboard

In the side menu, select **"Dashboards"** and then click **"New"**. Finally, click **"Add visualization"**

![New dashboard](../resources/grafana-inicial/grafana1.png)

![Add visualization](../resources/grafana-inicial/grafana2.png)



---

### 2️⃣ Panel 1: Requests Processed per Endpoint (per second)

> **Purpose:** Create the first visualization in Grafana from a Prometheus metric.

**In this panel we want to observe the rate of requests per second grouped by endpoint (uri).**

#### 📘 Step 1: Select the Data Source

1. Select `Prometheus` as the **Data source** at the top.

![Data source selection](../resources/grafana-inicial/datasource.png)

#### 📘 Step 2: Learn the two ways of building a query

Grafana offers **two query creation modes**

1. **Query Builder (visual builder):**
- Lets you select metrics and labels from drop-down menus without writing code.
- Ideal for beginners or when you do not remember the exact syntax.
- You can filter, add operations such as `sum`, `rate`, `avg` and group by labels (`by`).

2. **Code mode:**
- Lets you write the query directly using the PromQL language.
- Ideal for having full control and combining more complex functions.

Both modes produce the same result. You can switch between them using the **"Code / Builder"** button above the query field.

**Builder mode**
![Builder mode](../resources/grafana-inicial/builder.png)

**Code mode**
![Code mode](../resources/grafana-inicial/code.png)

#### 📘 Step 3: Configure the query

This panel will show how many requests the application processes per second, grouped by endpoint (`uri`).  
With this visualization you will be able to identify which routes are used the most, how the load varies over time and whether there are traffic peaks that coincide with increases in latency or errors.

The metric used counts how many requests have been processed, and PromQL converts those accumulated counts into a rate (requests per second – RPS) using the `rate` function. To define the query, follow these steps:

In **Code Mode**, write the following PromQL query:

```promql
sum by (uri) (rate(http_server_requests_seconds_count[1m]))
```

If you prefer to use the Query Builder, select:

```
Metric: http_server_requests_seconds_count
Operation: Range functions -> Rate() with a 1m range
Aggregate: Aggregate functions -> sum + `By label` uri
```


#### 📘 Step 4: Configure the visualization

In the right-hand panel of Grafana you will find several sections with options that let you customize the visualization.
For example:

* Visualization: the type of chart (lines, bars, gauge, table, etc.).

![Visualization menu](../resources/grafana-inicial/visualization-menu.png)

* Panel options: title, description

* Field options: value format, colors, and axis limits.

* Legend: how the names of the series are displayed (for example, showing the uri).

**Recommendations**
* Choose `Time series` as the visualization type.

* Change the panel title to: `Requests per second by endpoint`

* Enable the legend and select _Mode_ `Table` and _Placement_ `Right` to show the endpoints on the right.

* In the _Unit_ option use the value _Throughput_ -> Requests/sec (rps)

* Freely explore the other panel options: Grafana lets you adjust scales, colors and styles.

* Do not be afraid to experiment: the best way to learn is to make changes and observe how the chart changes.

**In the end you should see something like this**

![Finished panel 1](../resources/grafana-inicial/panel1.png)

*In the screenshots, the panel title appears in Spanish.*

Once finished, save the dashboard and give it a name that includes your username. For example, `jose.perez-o-dashboard`

---

### 3️⃣ Panel 2: Average Request Latency

From the dashboard view, use the `Add` option and then the `Visualization` option to add new panels.

![Add a panel](../resources/grafana-inicial/addvisualisation.png)



> **Suggested title:** Average response latency by endpoint(s)

**Interpretation:** 
This panel shows how long the application takes, on average, to respond to the requests of each endpoint.
A stable, low latency indicates good performance; peaks may suggest saturation, intensive processing or database problems.
### PromQL Query

```promql
sum by(uri) (rate(http_server_requests_seconds_sum[1m])) / sum by(uri) (rate(http_server_requests_seconds_count[1m]))
```
**Recommended settings:**

**Recommended visualization type**: 
-  **Time series** to observe its evolution over time.
- Alternatively, **Gauge** or **Stat panel**: shows the current average latency in seconds.


**Unit**: seconds (s)

**Color ranges:** (create thresholds)

- Green: < 0.2 s 

- Yellow: 0.2 – 0.5 s 

- Red: > 0.5 s

**Note:** Latency is usually measured using histograms instead of simply calculating the average, looking at, for example, the p99 latency or some other percentile of interest. For more information on how to add histograms to the application, you can check this [blog](https://coderstower.com/2022/05/30/spring-boot-observability-validating-tail-latency-with-percentiles/).


---

### 4️⃣ Panel 3: Application Errors (HTTP 4xx / 5xx)

> **Suggested title:** Application error rate (HTTP 4xx / 5xx)

**Purpose:**
Visualize the frequency of errors that occur in the application, distinguishing between:
- **4xx errors:** invalid or malformed requests (client failures).
- **5xx errors:** internal failures of the server or the business logic.

This panel will let you detect moments when the application fails and relate them to changes in load or latency.

**PromQL query:**
```promql
sum by (status,uri) ( rate(http_server_requests_seconds_count{status=~"4..|5.."}[1m])
)
```

**Other settings:**

**Unit** Requests per second

**Recommended visualization type**: 
-  **Time series** to observe its evolution over time.

Apply any visualization settings you consider necessary

---

### 5️⃣ Panel 4: Viewing Application Logs (Loki)

> **Suggested title:** Log explorer

**Purpose:**
Observe the **logs generated by the Java application** in real time, filter them by severity level (`INFO`, `WARN`, `ERROR`) and relate them to the metrics seen in the previous panels.

![Log panel](../resources/grafana-inicial/log-panel.png)

#### 📘 Step 1: Create the `$LogLevel` variable

1. At the top of the dashboard, click the ⚙️ **(Settings)** icon → **Variables** → **Add variable**.  
2. Configure the following fields:

| Field | Value |
|-------|-------|
| **Name** | `LogLevel` |
| **Label** | `LogLevel` |
| **Type** | `Custom` |
| **Values separated by commas** | `INFO, WARN, ERROR` |
| **Include All option** | ✅ Enabled |
| **Multi-value** | ✅ Enabled |

3. Click **Add** and then **Save dashboard**.

This variable will let you dynamically filter the log level shown, from a drop-down menu at the top of the dashboard.

![LogLevel variable](../resources/grafana-inicial/loglevelvar.png)

#### 📘 Step 2: Create the log panel

1. From the dashboard, select **"Add panel"** and choose the `Loki` data source.
2. In the query field, write the following **LogQL query**:

```logql
{container_name="java-application"} | level =~ `$LogLevel`
```

#### Interpretation of the query:

It shows all the logs generated by the java-application container,
extracting the date, logger, severity level and message of each line,
and dynamically filtering by the level selected in $LogLevel.



#### 📘 Step 3: Configure the visualization

**Type**: Logs panel

**Recommended options:**

* Enable "Wrap lines" (to read long messages).

* Sort by timestamp in descending order.


![Log panel settings](../resources/grafana-inicial/log-panel-config.png)



---

# 🌟 Lab Extension: Creating Additional Visualizations

Now that you have configured your base dashboard and the main panels (requests, latency, errors and logs), it is time to **explore the available metrics and data on your own** to create your own visualizations.

The goal is for you to practice interpreting metrics and learn to choose suitable representations to communicate the state and behavior of the system.

---


## 🛠️ Extending the Dashboard

Up to this point you have built the **base dashboard**, with panels that show the requests, latency, errors and logs of the application.  
Now you will use the remaining metrics available in Prometheus and the data from Loki to **extend your dashboard** with your own visualizations.

### 📝 Instructions

Design **at least two new visualizations** that complement the existing ones.  

For each one, define: (Do not forget to add it to your logbook)
    - **Purpose:** what you want to analyze or show.  
    - **Panel title:** a clear and descriptive name.  
    - **Query:** the PromQL or LogQL expression you will use.  
    - **Visualization type:** *Time series*, *Gauge*, *Bar chart*, *Stat*, *Logs*, among others.  
    - **Optional settings:** colors, units, legend, time range or refresh rate.  
    - a brief comment for each additional panel explaining what conclusions or patterns you observed.

### 💡 Recommendations

- Explore the metrics available in `actuator/prometheus`. You can also propose new visualizations of metrics that have already been used if you consider them relevant for monitoring the application.
- If you use **Loki**, you can apply regular expressions and filters to count, group or visualize specific logs (for example, errors, warnings or informational messages).  
- Use **Builder mode** if you prefer to build queries from menus, or **Code mode** to write the expressions directly. If you wish, use LLM models to generate the queries from the purpose you previously defined.
- Adjust the **colors and units** so that the data is easy to read (for example, convert bytes to MB or seconds to milliseconds).  
- Try different **panel types** until you find the visualization that best communicates the observed behavior.  

### 📝 Final Analysis (Logbook)

- What other data would you like to visualize if you had more information available?

---

## ✅ Verification

**Make sure you have:**
- ☑️ A dashboard with 4 base panels (requests, latency, errors, logs)
- ☑️ At least 2 additional visualizations
- ☑️ Complete documentation in your logbook
- ☑️ Screenshots of all the panels

> **💡 Tip:** A good dashboard tells a story about the behavior of your system.

---

## 📍 Next Steps

Now that you have a working dashboard, it is time to create your own custom metric.

---

<div class="finish-stage-container">
  <button id="finish-stage-btn" class="finish-stage-btn" data-next-url="./4-propuesta-metrica">
    ✅ Finish Stage and Continue ➡️
  </button>
  <p class="finish-stage-info">
    💾 When you click, your time will be saved automatically and you will continue to the next stage
  </p>
</div>

---
