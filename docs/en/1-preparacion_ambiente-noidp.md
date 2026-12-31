# 🚀 Stage 1: Lab Environment Setup

<div align="center">

[🏠 Home](./README.md) | [➡️ Next: Stage 2](./2-metricas-iniciales.md)

</div>

---

<!-- Timer Component -->
<link rel="stylesheet" href="../assets/css/timer.css">
<div id="stage-timer" data-stage-id="etapa1" data-stage-name="Stage 1: Environment Setup"></div>
<script src="../assets/js/stage-timer.js"></script>

---

> **ℹ️ Note:** Some screenshots show the AWS console in Spanish. The instructions use the names of the English console, with the Spanish label in parentheses where it appears in a screenshot.

## 📦 Getting the Source Code

> **Step 1:** Preparing the repository

1. Create a **public** fork of the following repository: [https://github.com/AndresMarcelo7/telemetry_lab](https://github.com/AndresMarcelo7/telemetry_lab)
2. Clone the repository locally

---

## ☁️ AWS Instance Configuration

1. Go to the [AWS](https://116981771521.signin.aws.amazon.com/console) console and sign in using your email username without the domain (replacing characters such as "." and "-" with "_"). For example, if your email is `jose.perez-p@escuelaing.edu.co`, your username would be `jose_perez_p`. The password is your generated username with the first letter capitalized + "\_" + your student code (ID card number). **EXAMPLE: for** `jose.perez-p@escuelaing.edu.co` **with ID card 123456, the password would be Jose_perez_p_123456**

2. Make sure the account region is `us-east-1` - United States (N. Virginia)

![Region selection](../resources/provisioning/region.png)

3. Using the search bar at the top center, go to the EC2 service

![Go to EC2](../resources/provisioning/gotoec2.png)

4. Click `Launch instance` ("Lanzar la instancia").

![Launch instance](../resources/provisioning/instance.png)

5. Fill in the following items:

**General information**

- Name: use your institutional (Enlace) username to name the instance, following the format `{enlace username}-instance`, for example `jose.perez-p-instance`
- Amazon Machine Image (AMI): select the option `Amazon Linux 2023 kernel-6.12 AMI`
- Instance type: `t2.micro`

**Network settings**

- Select the security group `ec2-public-sg`

**Advanced details**

- IAM instance profile: select the role `ec2basicrole`

6. Then click `Launch instance`, and select the option `Proceed without a key pair`

7. Wait until the instance state is `Running` ("En ejecución")


![Running instance](../resources/provisioning/instance_ready.png)

8. Select the instance and click `Connect` ("Conectar")

![Connect to the instance](../resources/provisioning/connect.png)

9. Select the `Session Manager` ("Administrador de sesiones") tab and click `Connect`

![Session Manager](../resources/provisioning/connect2.png)


10. Once inside the instance, run the following commands. Their purpose is to 1. install Docker, 2. allow the current user to use it without requiring `sudo`, and 3. install docker compose

```sh
sudo dnf update -y
sudo dnf remove -y docker docker-client docker-client-latest docker-common docker-latest docker-latest-logrotate docker-logrotate docker-engine
sudo dnf -y install dnf-plugins-core
sudo dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
sudo sed -i 's/$releasever/9/g' /etc/yum.repos.d/docker-ce.repo
sudo dnf -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker ssm-user
sudo docker compose version
```


At the end of the process you should get a message similar to `Docker Compose version v2.40.3`. To continue, close the tab and connect to the instance again.

---

## 🐳 Initial Project Deployment

1. Go to the main AWS console or the search bar and look for the S3 service.
![S3 in the console](../resources/provisioning/s3console.png)
2. Select the bucket named: `eci-source-code-bucket-mr`
![Bucket selection](../resources/provisioning/selected_bucket.png)
3. Create a new folder with the following format: [ENLACE-USERNAME]-code. E.g.: andres.marcelo-code
![Create folder](../resources/provisioning/folder.png)
![Folder name](../resources/provisioning/folder2.png)
4. Compress **the root folder of the project** source code in .zip format with the name `telemetry_lab.zip` and upload it to S3 by dragging the file onto the interface. Keep in mind that you must repeat the following steps each time you modify the code.
5. Copy the address of the `.zip` file by clicking `Copy S3 URI`
![Copy S3 URI](../resources/provisioning/s3uri.png)
6. In the EC2 instance created earlier, run the following command:
 ```
 sudo mkdir -p /usr/telemetry_lab && cd /usr/telemetry_lab && sudo aws s3 cp {PASTE THE S3 URI OF THE .ZIP FILE HERE} . 
 sudo unzip telemetry_lab.zip && cd telemetry_lab 
 ```
 These commands 1. create the folder `/usr/telemetry_lab`, 2. download the files from S3 using the AWS CLI and 3. unzip the file and navigate to its contents.
7. To run the project we will use `docker compose`, which lets us orchestrate the services mentioned in the architecture (our app, Grafana, Prometheus and Loki) using containers. To do so, use the command `docker compose up --build -d`. When the command finishes, we will have all the infrastructure needed to carry out the lab.
8. Verify that the application is running. To do so, go back to the EC2 instances console and select your instance; in the bottom panel you will find the public DNS of the instance, which we will use to access our application.

> **💡 Important note:**
> Steps **4–8 must be repeated each time you want to change the code inside the instance**.  
> This will be necessary in later sections.

 ![Public DNS](../resources/provisioning/DNS.png)

With the DNS you obtained, go to the following URL to get the basic information of the application: 

`http://{Public-DNS}/api/`

You should see something like this: 

![Application running](../resources/provisioning/running-app.png)

---

## 🔧 Included Observability Configuration

The application you just deployed comes preconfigured with the integrations needed to expose metrics and logs. This configuration is in the `application.properties` file.

### Configured Properties:

![Spring Boot configuration](../resources/provisioning/java-conf.png)

> **💡 Important note:** This configuration is already included in the template, so you do not need to modify it. However, it is important that you understand what it does, since it is the basis for all the monitoring you will implement in the following stages.

 

 ---

<details>
<summary><h3>If you want to understand the details of the <code>docker-compose.yml</code> file, click on this section</h3></summary>

Below is a description of what each section of the `docker-compose.yml` file does, which services are deployed and on which ports they will be available.

---

#### Networks

```yaml
networks:
  telemetry:
    name: telemetry
    driver: bridge
```

This section creates a Docker network called **telemetry**.  
All the services connect to this network so that they can communicate with each other using service names.

---

#### Service: Java Application

```yaml
  java-application:
    build:
      context: java-application
      dockerfile: Dockerfile
    container_name: java-application
    ports:
      - "80:8080"
    networks:
      - telemetry
```

- Builds and runs the lab's Java application.  
- Exposes the **internal port 8080** on **port 80** of the EC2 server.  
- The application will be accessible from the browser at:
```
http://{Public-DNS}
```
---

#### Service: Prometheus

```yaml
  prometheus:
    container_name: prometheus-svc
    image: prom/prometheus:v3.3.0
    ports: 
      - "9091:9090"
    volumes:
      - ./prometheus/prometheus.yaml:/etc/prometheus/prometheus.yaml
    command: --config.file=/etc/prometheus/prometheus.yaml
    networks:
      - telemetry
```

- Prometheus collects metrics exposed by the application and other services.  
- It uses the file `./prometheus/prometheus.yaml` to specify a custom configuration (monitoring targets).  
- It is exposed on port **9091** of the host.

---

#### Service: Loki (Logs)

```yaml
  loki:
    image: grafana/loki:2.9.4
    container_name: loki
    command: -config.file=/etc/loki/loki.yaml
    volumes:
      - ./loki-data/loki.yaml:/etc/loki/loki.yaml
    ports:
      - "3100:3100"
      - "9096:9096"
    networks:
      - telemetry
```

- Loki receives and stores the logs sent by Promtail.  
- It exposes its API on port **3100** and its internal metrics on **9096**.

---

#### Service: Promtail

```yaml
  promtail:
    image: grafana/promtail:2.9.4
    container_name: promtail
    volumes:
      - /var/lib/docker/containers:/var/lib/docker/containers:ro
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./loki-data/promtail-config.yaml:/etc/promtail/config.yaml
    command: -config.file=/etc/promtail/config.yaml
    depends_on:
      - loki
    networks:
      - telemetry
```

- Promtail acts as a log collection agent.  
- It reads the logs of the system's Docker containers.  
- It sends these logs to Loki.  
- It does not expose any ports externally.

---

#### Service: Grafana

```yaml
  grafana:
    image: grafana/grafana:11.6.1
    ports:
      - "3000:3000"
    environment:
      - GF_AUTH_BASIC_ENABLED=false
      - GF_AUTH_ANONYMOUS_ENABLED=true
      - GF_AUTH_ANONYMOUS_ORG_ROLE=Admin
      - GF_PATHS_PROVISIONING=/etc/grafana/provisioning
    volumes:
      - grafana-storage:/var/lib/grafana
    networks:
      - telemetry
```

- Grafana lets you visualize the system's metrics and logs.  
- It is exposed on port **3000**.

Access:

```
http://{Public-DNS}:3000
```

---

#### Volumes

```yaml
volumes:
  grafana-storage:
```

The **grafana-storage** volume persists Grafana dashboards, configuration and data even if the container is restarted.

</details>

---

## ✅ Environment Verification

If you got this far and can see the application running in your browser, **congratulations!** You have successfully completed the environment setup.

> **💡 Tip:** Save the public DNS of your instance; you will need it throughout the lab.

**Record in your logbook (you can find it at the path /docs/Bitacora.md of your repository):**
- ✍️ Public DNS of your EC2 instance
- 📸 Screenshot of the application running
- 📝 Any problem you encountered and how you solved it

---

## 📍 Next Steps

Now that your environment is configured, it is time to explore the metrics exposed by the application.


---

<div class="finish-stage-container">
  <button id="finish-stage-btn" class="finish-stage-btn" data-next-url="./2-metricas-iniciales">
    ✅ Finish Stage and Continue ➡️
  </button>
  <p class="finish-stage-info">
    💾 When you click, your time will be saved automatically and you will continue to the next stage
  </p>
</div>
