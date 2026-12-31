# 🔍 Stage 3: System Experimentation and Analysis

<div align="center">

[⬅️ Previous: Stage 2.2](./4-propuesta-metrica.md) | [🏠 Home](./README.md)

</div>

---

<!-- Timer Component -->
<link rel="stylesheet" href="../assets/css/timer.css">
<div id="stage-timer" data-stage-id="etapa3" data-stage-name="Stage 3: Experimentation and Analysis"></div>
<script src="../assets/js/stage-timer.js"></script>

---

## 🎯 Objective

Analyze the real behavior of the application using the dashboard built in Grafana, identify patterns, anomalies or unexpected behaviors, and reflect on possible causes based only on the observed metrics and logs.

As part of this stage, if you detect anomalous behavior in any endpoint, you must **try to fix it by modifying the application code** and then observe how the metrics change after the adjustment.

---

## 📋 Experimentation Process

### 1️⃣ Preparing the Environment

1. Open your dashboard in Grafana.  
2. Verify that the application is running.  
3. Generate traffic to the API using the method you prefer:
   - browser  
   - Postman  
   - `curl`  

Send requests of different types and at different frequencies. Your goal is to observe how the application responds under different usage patterns.

---

### 2️⃣ Guided Observation: Exploring the Behavior of the System

While you experiment with the application, analyze how the panels of your dashboard react. Use these questions as a guide (you do not need to answer them in the logbook):

#### 📊 2.1. Traffic and Load
- Does the request rate increase when you send several requests in a row?  
- Are there endpoints that behave differently under the same load?

#### ⚡ 2.2. Performance
- Does latency remain stable or does it vary?  
- Do latency peaks coincide with moments of higher traffic?

#### ⚠️ 2.3. Errors
- Do errors appear in the HTTP status code visualization?  
- Are they concentrated in certain endpoints?  
- Do they coincide in time with something in the logs?

#### 📝 2.4. Logs
With the Loki-based log panel:
- Filter by level (`INFO`, `WARN`, `ERROR`).  
- Do you see repetitive messages?  
- Do the logs help you interpret peaks or drops in the metrics?

---

### 3️⃣ Identifying Cause-Effect Relationships

Try to correlate what you see:

- Traffic - Latency  
- Latency - Errors  
- Errors - Log messages  
- Logs - Patterns in the endpoints  

Adjust the time range to look in more detail (last 5 minutes, 15 minutes, 1 hour). To do so, you can select a time window directly on the Grafana visualizations if you want to "zoom in" on a specific area, or use the fixed options of the dashboard.

---

### 4️⃣ Detecting Anomalies and Points of Interest

Briefly document in your logbook:

- How would you describe the anomaly?
- Which panels helped you identify the anomaly?  
- What could be the cause of the anomaly? <--- Try to guess the cause; it does not need to be correct.
- Add a screenshot of the dashboard showing the anomaly

---

### 5️⃣ Attempting to Fix the Anomalies

Based on the anomalies identified previously (variations in latency, frequent errors, unexpected responses, etc.), try to fix the observed behavior.

#### 🔧 5.1. Modify the Code  
Review the application code and make the adjustments you think could mitigate or fix the anomaly.
Some suggestions:  
- improve validations  
- adjust internal logic  
- refactor a fragment  
- correct a condition  
- optimize data manipulation  
- improve exception handling  

Briefly document in your logbook the adjustments you made.

*Apply the scientific method → observe, formulate hypotheses, intervene and observe again.*

#### 🚀 5.2. Deploy the Application Again  
Build, run and generate traffic to the endpoint again. (See Stage 1 - Environment Setup)

#### 👀 5.3. Observe How the Metric Changes  
- Did the adjustment work?
- Analyze the impact of the change: did the latency change? did the errors decrease?   
- Add a screenshot of the dashboard showing its state after the adjustment (set a time range that shows the before and after).

Record your observations in the logbook.

---

### 6️⃣ Recording Observations

In your lab logbook, document a brief **Final reflection:**  
   - Which panel was most useful to you for detecting problems?  
   - Which metric provides the most value for monitoring a real system?  
   - What would you add to or improve in your dashboard?

---

## 🎉 Stage Conclusion

In this stage you used metrics and logs as fundamental tools to understand the behavior of a running system.  
You also applied an iterative process of analysis and correction, very similar to the one used in real observability environments, where dashboards are key to detecting problems and validating improvements.

---

## 🎓 Congratulations!

You have successfully completed the Observability and Telemetry lab. You now have hands-on experience in:

- ✅ Deploying instrumented applications in the cloud
- ✅ Analyzing metrics with Prometheus
- ✅ Creating effective dashboards in Grafana
- ✅ Implementing custom metrics
- ✅ Detecting and fixing anomalies using observability
- ✅ Applying the scientific method in software engineering

**These skills are fundamental for modern software engineering and DevOps.**

---

## Further Exploration (Optional)

If you still have time available, feel free to explore the lab environment and the capabilities of the tools on your own. Some ideas:

- Try new filters and views in Grafana
- Explore more advanced queries in Loki
- Add more panels to the dashboard
- Check how the metrics change with different traffic patterns
- Observe what happens if you load less-used endpoints
- Investigate whether you can detect behaviors that went unnoticed
- Explore other Grafana features

### 📌 Important:
If you find something curious, unexpected or relevant, document your additional findings in your logbook.
You do not need in-depth explanations — just record what you observed and why it caught your attention.

---

<div align="center">

### 📚 Resources to Keep Learning

- [Prometheus Best Practices](https://prometheus.io/docs/practices/naming/)
- [Grafana Dashboard Best Practices](https://grafana.com/docs/grafana/latest/dashboards/build-dashboards/best-practices/)
- [The Four Golden Signals](https://sre.google/sre-book/monitoring-distributed-systems/)
- [Observability Engineering (O'Reilly Book)](https://www.oreilly.com/library/view/observability-engineering/9781492076438/)

---

<div class="finish-stage-container">
  <button id="finish-stage-btn" class="finish-stage-btn" data-next-url="">
    🏆 Finish Lab ✅
  </button>
  <p class="finish-stage-info">
    💾 When you click, your time will be saved and you will see the full summary below. Take a screenshot of the report and attach it to your logbook.
  </p>
</div>

**Thank you for completing this lab! 🚀**

---

## 📊 Lab Time Summary

<div id="time-summary-container"></div>

<script>
// Display time summary for all stages
document.addEventListener('DOMContentLoaded', function() {
  const container = document.getElementById('time-summary-container');
  if (!container) return;
  
  const stages = [
    { id: 'etapa1', name: 'Stage 1: Environment Setup', estimated: '20-30 min' },
    { id: 'etapa2', name: 'Stage 2: Initial Metrics', estimated: '15-20 min' },
    { id: 'etapa2-1', name: 'Stage 2.1: Base Dashboard in Grafana', estimated: '30-40 min' },
    { id: 'etapa2-2', name: 'Stage 2.2: Custom Metric Proposal', estimated: '25-35 min' },
    { id: 'etapa3', name: 'Stage 3: Experimentation and Analysis', estimated: '30-40 min' }
  ];
  
  let html = '<table class="time-summary-table"><thead><tr><th>Stage</th><th>Estimated Time</th><th>Your Time</th><th>Status</th></tr></thead><tbody>';
  
  let totalTime = 0;
  let completedCount = 0;
  
  stages.forEach(stage => {
    const completionKey = `stage_${stage.id}_completed`;
    const data = localStorage.getItem(completionKey);
    
    let actualTime = '-';
    let status = '❌ Not completed';
    
    if (data) {
      const completion = JSON.parse(data);
      actualTime = completion.timeText;
      status = '✅ Completed';
      totalTime += completion.timeSpent;
      completedCount++;
    }
    
    html += `<tr><td><strong>${stage.name}</strong></td><td>${stage.estimated}</td><td><strong>${actualTime}</strong></td><td>${status}</td></tr>`;
  });
  
  // Total row
  if (totalTime > 0) {
    const hours = Math.floor(totalTime / 3600000);
    const minutes = Math.floor((totalTime % 3600000) / 60000);
    const seconds = Math.floor((totalTime % 60000) / 1000);
    
    let totalText = '';
    if (hours > 0) totalText += `${hours}h `;
    if (minutes > 0) totalText += `${minutes}m `;
    totalText += `${seconds}s`;
    
    html += `<tr class="total-time-row"><td colspan="2"><strong>🏆 Total Time</strong></td><td colspan="2"><strong>${totalText}</strong> (${completedCount}/5 stages)</td></tr>`;
  } else {
    html += `<tr class="total-time-row"><td colspan="4" style="text-align:center;"><em>You have not completed any stage yet. Times will be recorded when you click "Finish Stage" in each section.</em></td></tr>`;
  }
  
  html += '</tbody></table>';
  
  // Add clear data button
  html += '<div style="text-align: center; margin-top: 20px;"><button onclick="clearAllTimes()" style="background: #ef4444; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600;">🗑️ Clear All Times</button></div>';
  
  container.innerHTML = html;
});

function clearAllTimes() {
  if (confirm('Are you sure you want to delete all recorded times? This action cannot be undone.')) {
    const stages = ['etapa1', 'etapa2', 'etapa2-1', 'etapa2-2', 'etapa3'];
    stages.forEach(stageId => {
      localStorage.removeItem(`stage_${stageId}`);
      localStorage.removeItem(`stage_${stageId}_completed`);
    });
    localStorage.removeItem('lab_total_time');
    location.reload();
  }
}
</script>

</div>
