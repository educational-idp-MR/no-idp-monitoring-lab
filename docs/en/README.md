# 🔬 Telemetry and Observability Workshop in DevOps Environments

> **Welcome to the observability lab**  
> This workshop will guide you through the hands-on implementation of metrics, logs and dashboards using Prometheus, Grafana and Loki.

---

## ⏱️ Estimated Duration of the Experiment

> **💡 Tip for measuring your time:**  
> This page includes a tool to measure the time spent on each stage. Make sure to start the timer at the beginning of each stage and to press
the finish stage button at the end.

## 🎯 Workshop Objectives

By the end of this lab, you will be able to:

- ✅ **Deploy** an application instrumented with telemetry in a cloud environment
- ✅ **Analyze** metrics exposed by applications using Prometheus
- ✅ **Build** interactive dashboards in Grafana to visualize the behavior of the system
- ✅ **Implement** custom metrics based on the business domain
- ✅ **Detect** anomalies and correlate events using metrics and logs
- ✅ **Apply** the scientific method to diagnose and fix problems

---

## 🏗️ Architecture

This lab uses the following components:

![Lab architecture](../resources/architecture.png)

Each student has a Java application that is already configured to expose metrics through the `actuator/prometheus` endpoint. A docker-compose file is also included to
make it easier to deploy the application together with the components for collecting and visualizing metrics and logs.

The docker-compose file creates the following components:
1. Loki collects and stores the logs of the students' applications
2. Prometheus collects and stores the metrics of the students' applications
3. Grafana integrates with Loki and Prometheus so that visualizations can be created from the stored data.

To deploy the application, each student has an AWS user with which they can create an EC2 machine.
They can also use S3 to store the code and download it from the instance. Each instance is configured with
`Session Manager`, which lets the student access the instance's console from the AWS web interface.

---

## Tips for completing the lab

1. **Follow the order:** Complete the stages in sequence (do not skip steps)
2. **Experiment:** Do not be afraid to explore beyond the instructions

**Ready to start?** 👇

### ➡️ [**Start with Stage 1: Environment Setup**](./1-preparacion_ambiente-noidp.md)

---

## 📖 Additional Resources

- 📚 [Prometheus Documentation](https://prometheus.io/docs/)
- 📚 [Grafana Documentation](https://grafana.com/docs/)
- 📚 [PromQL Cheat Sheet](https://promlabs.com/promql-cheat-sheet/)
- 📚 [LogQL Guide](https://grafana.com/docs/loki/latest/logql/)
- 📚 [Spring Boot Actuator Metrics](https://docs.spring.io/spring-boot/docs/current/reference/html/actuator.html#actuator.metrics)

---

<div align="center">

**Good luck and enjoy the lab! 🎉**

</div>
