/* NCA-AIIO Master Study Hub: question bank drill-ops. Original questions; facts checked on NVIDIA sites 2026-12-15. */
window.QUIZ_BANK = {
 "id": "drill-ops",
 "title": "Drill: AI Operations",
 "prefix": "DO",
 "description": "32 questions, 8 on each AI Operations objective, including cross-objective scenarios.",
 "built": "2026-12-15",
 "questions": [
  {
   "id": "DO-001",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "BCM high availability: two head nodes as an active/passive failover pair remove the single point of failure",
   "concept": "bcm-head-node-ha",
   "stem": "A 64-node GPU cluster is provisioned and monitored from a single NVIDIA Base Command Manager (BCM) head node. Last month that server's motherboard failed, and for two days no node could be reimaged and cluster monitoring went dark. What should the operations team change so that one failed management server no longer stops these services?",
   "options": [
    "Install BCM on every compute node so that each node can provision and monitor itself",
    "Add a second BCM head node as a failover pair, so the passive head takes over if the active one fails",
    "Back up the head node's disk every night and restore it onto spare hardware after a failure",
    "Move cluster monitoring onto each node's BMC, since the BMCs keep running even when the head node is down"
   ],
   "answer": [
    1
   ],
   "explanation": "BCM supports high availability (HA): two head nodes form a failover pair, one active and one passive. If the active head fails, the passive head takes over the same services with minimal downtime. NVIDIA's DGX BasePOD and Mission Control deployment guides both set up this pair, so a single failed management server no longer stops provisioning and monitoring.",
   "whyWrong": {
    "0": "BCM is designed around a head node (or an HA pair of head nodes) that provisions images to the other nodes. Turning every compute node into its own manager is not how BCM works and wastes GPU servers.",
    "2": "Backups help you rebuild, but a restore still takes hours or days. It does not give the near-immediate takeover that a failover pair provides.",
    "3": "BMCs are per-server out-of-band controllers. They do not provision images or replace the cluster manager's services."
   },
   "lesson": "lessons/L13-1.html#bcm",
   "source": {
    "label": "NVIDIA Base Command Manager Administrator Manual: High Availability",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/ha"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-002",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "compare",
   "tests": "NVSM monitors DGX system-level health (drives, PSUs, fans, DIMMs, network, GPUs); DCGM focuses on GPU management and telemetry",
   "concept": "nvsm-vs-dcgm",
   "stem": "An administrator already collects GPU telemetry with NVIDIA DCGM and asks why NVSM (NVIDIA System Management) also runs on every DGX system. Which statement best describes how the two tools differ?",
   "options": [
    "NVSM is the cluster-wide job scheduler for DGX systems, while DCGM is the tool that installs and updates each node's GPU drivers",
    "NVSM monitors the InfiniBand switches across the fabric; DCGM monitors the DGX chassis hardware",
    "NVSM watches the whole DGX system's health (drives, power supplies, fans, DIMMs, network ports); DCGM focuses on the GPUs",
    "They are the same product: NVSM is simply the older name for DCGM"
   ],
   "answer": [
    2
   ],
   "explanation": "NVSM is NVIDIA's software for managing and monitoring NVIDIA-designed servers such as DGX. Its always-on health monitors cover storage, power supplies, fans, CPUs, DIMMs, GPUs, PCIe, network ports and NVSwitch; alerts are logged and can be emailed. It also runs on-demand health checks and builds a log bundle for NVIDIA support. DCGM manages and monitors the GPUs themselves: health, diagnostics, telemetry and policies, at cluster scale.",
   "whyWrong": {
    "0": "Neither is right. Jobs are scheduled by Slurm or Kubernetes, and drivers are installed with the OS image or the GPU Operator.",
    "1": "This mixes up the tools. InfiniBand fabrics are managed with UFM, and DCGM is GPU-focused, not a chassis monitor.",
    "3": "There was no such rename. NVSM and DCGM are separate, current NVIDIA tools that complement each other."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "NVIDIA System Management (NVSM) User Guide: Introduction",
    "url": "https://docs.nvidia.com/datacenter/nvsm/nvsm-user-guide/latest/introduction.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-003",
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "INF-7"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "In-band management network carries provisioning, NFS access and user access; the OOB network carries low-speed BMC and device management",
   "concept": "inband-vs-oob-network",
   "stem": "A team copying a DGX SuperPOD design notices that the out-of-band (OOB) management network uses 1 Gb/s switches, while the in-band management network runs at 100 Gb/s or more. A junior engineer proposes moving node OS provisioning and user logins to the Slurm head nodes onto the OOB network, 'because both are management traffic'. What is wrong with the proposal?",
   "options": [
    "Nothing is wrong: every kind of management traffic should share one network to keep the design simple",
    "Provisioning can use the OOB network, but the user logins should move onto the GPU compute fabric",
    "The OOB network should be upgraded to 400 Gb/s so it can also carry the checkpoint writes",
    "The OOB network is a separate low-speed path for BMCs and device management; provisioning, NFS access and user logins belong on the in-band network"
   ],
   "answer": [
    3
   ],
   "explanation": "In NVIDIA's DGX SuperPOD reference architectures the in-band management network connects the services that manage the cluster and carries node provisioning, data movement, access to the NFS tier, internet access, and end-user access to Slurm head nodes and Kubernetes services. The OOB network connects the BMC ports and other device-management ports, on 1 Gb/s switches, as an independent path for administrators. The word 'management' in both names is the trap.",
   "whyWrong": {
    "0": "Keeping OOB separate is the point: admins can still reach a node's BMC when the in-band network or the OS is down. It is also far too slow for provisioning.",
    "1": "The compute fabric is reserved for GPU-to-GPU (east-west) traffic. User access goes over the in-band network.",
    "2": "Checkpoints go to storage over the storage fabric. The OOB network stays a small, separate management path."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "NVIDIA DGX SuperPOD Reference Architecture (DGX H200): Key Components",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-h200/latest/dgx-superpod-components.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-004",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Mission Control's autonomous recovery engine: anomaly detection and isolation, fast job restart, automated hardware remediation",
   "concept": "autonomous-recovery-engine",
   "stem": "A company runs multi-week training jobs on GB200 NVL72 racks operated with NVIDIA Mission Control. Which of the following are functions of Mission Control's autonomous recovery engine? Select all that apply.",
   "options": [
    "Removing the need to save checkpoints, because recovered jobs never restart",
    "Getting the interrupted training job running again quickly, for example from its latest checkpoint",
    "Rewriting the model's training code so that the job can no longer fail",
    "Detecting anomalies such as failing hardware while a job runs, and isolating the affected nodes",
    "Running automated hardware remediation steps (runbooks) on the faulty components"
   ],
   "answer": [
    1,
    3,
    4
   ],
   "explanation": "NVIDIA describes Mission Control's autonomous recovery engine as spanning anomaly detection, isolation, fast job restart and automated hardware remediation. It is delivered as autonomous hardware recovery and autonomous job recovery, works with Slurm, and uses NVIDIA Run:ai for Kubernetes; Mission Control 2.5 extended it to Kubernetes-based workloads.",
   "whyWrong": {
    "0": "Fast restart depends on checkpoints. Without them, a restarted job would lose all its progress.",
    "2": "Operations software does not change model code. Recovery works around failures; it does not prevent them."
   },
   "lesson": "lessons/L13-1.html#mission-control",
   "source": {
    "label": "NVIDIA Mission Control",
    "url": "https://www.nvidia.com/en-us/data-center/mission-control/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-005",
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Mission Control integrates with the facility BMS over MQTT and runs leak action policies that coordinate IT isolation and the facility response",
   "concept": "bms-leak-integration",
   "stem": "In a liquid-cooled GB300 NVL72 deployment, a leak sensor trips beside one rack's coolant piping. The IT side must stop workloads and isolate the affected trays, while the facility side must close valves and cut power circuits. How does NVIDIA Mission Control coordinate both sides?",
   "options": [
    "It links to the site's building management system (BMS) over MQTT and runs leak policies scoped from device to building",
    "DCGM spots the leak from GPU temperature readings and powers the rack down on its own",
    "Slurm polls the coolant distribution unit directly and drains the nodes, so no BMS is involved",
    "UFM reroutes all InfiniBand traffic away from the wet rack, which is the only response the situation needs from the IT side"
   ],
   "answer": [
    0
   ],
   "explanation": "GB200/GB300 NVL72 systems define leak detection at the tray, rack and data-center (CDU and piping) levels. Mission Control's BMS integration, a Mission Control-exclusive feature, talks to the customer's BMS through an MQTT broker. Leak action policies follow the physical hierarchy, with templates for device, rack, row, room and building, and coordinate the BMCs, the cluster manager and the BMS.",
   "whyWrong": {
    "1": "DCGM is GPU telemetry. Leak sensors sit on trays, racks and CDUs, and their events reach the cluster through BMCs and the BMS.",
    "2": "Slurm does not read facility sensors. NVIDIA's design relies on integrating the customer's BMS.",
    "3": "UFM manages the InfiniBand fabric. It does not detect leaks, close valves or cut power."
   },
   "lesson": "lessons/L13-1.html#mission-control",
   "source": {
    "label": "NVIDIA Mission Control: Integration with Building Management System",
    "url": "https://docs.nvidia.com/mission-control/docs/nmc-software-installation-guide/2.5.0/integration-of-bms-with-bcm.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-006",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Mission Control separates the admin and user control planes onto different nodes for security",
   "concept": "separate-admin-user-control-planes",
   "stem": "An AI factory team is laying out the control-plane servers for a new NVIDIA Mission Control deployment. To save hardware, one architect wants the admin services (BCM, observability, autonomous recovery) and the user-facing services (Slurm login nodes, the Run:ai control plane and scheduler) on the same few servers. Which design is MOST appropriate?",
   "options": [
    "Put everything on the BCM head nodes, because fewer servers means fewer systems to secure",
    "Keep separate admin and user control planes on different nodes, as NVIDIA's layout does, so user access never lands next to admin services",
    "Run all control-plane services on the GPU compute nodes so that no extra servers are needed",
    "Host the admin services in a public cloud and keep the user services on premises"
   ],
   "answer": [
    1
   ],
   "explanation": "Mission Control's platform overview lists separated admin and user control planes for enhanced security. Admin nodes run the BCM-integrated services (autonomous hardware and job recovery, the observability stack), while user-facing nodes run the Run:ai control plane and scheduler and give access to Slurm. Splitting them limits the damage if a user-facing service is compromised.",
   "whyWrong": {
    "0": "Mixing user logins with admin tools widens what a compromised user account can reach. NVIDIA separates them on purpose.",
    "2": "That takes resources from GPU jobs and mixes user workloads with management services. The design uses dedicated control-plane nodes.",
    "3": "That is not NVIDIA's design. It adds an outside dependency and latency, and it is not what separating the planes means."
   },
   "lesson": "lessons/L13-1.html#mission-control",
   "source": {
    "label": "NVIDIA Mission Control Software Installation Guide: Introduction",
    "url": "https://docs.nvidia.com/mission-control/docs/nmc-software-installation-guide/2.2.0/nmc-introduction.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-007",
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "NVIDIA NMX (NMX-C, NMX-T, NMX-M) manages and monitors NVLink switches, domains and partitions in NVL72 racks",
   "concept": "nmx-nvlink-fabric-management",
   "stem": "An operations team running GB200 NVL72 racks already sees GPU telemetry in DCGM and InfiniBand fabric status in UFM. They still have no view of the NVLink switch trays: switch health, the 72-GPU NVLink domain and its partitions. Which NVIDIA software is built for that job?",
   "options": [
    "NVIDIA UFM, extended with a plugin that adds NVLink switches to the InfiniBand view",
    "The NVIDIA Network Operator, which configures the NVLink partitions from Kubernetes",
    "NVIDIA NMX, the NVLink Management Software (NMX-Controller, NMX-Telemetry and NMX-Manager)",
    "The Kubernetes device plugin, which advertises the NVLink switch trays as schedulable resources"
   ],
   "answer": [
    2
   ],
   "explanation": "NMX is NVIDIA's integrated platform for managing and monitoring NVLink switches, domains and partitions. NMX-Controller runs in the switch tray's NVOS as the fabric's SDN controller, NMX-Telemetry collects switch telemetry, and NMX-Manager centralizes monitoring with a REST API and Prometheus scraping. Name note: newer Mission Control docs list this central role under NetQ ('formerly NMX-M'), so recognize both names.",
   "whyWrong": {
    "0": "UFM manages InfiniBand scale-out fabrics. NVLink switches and partitions are handled by NMX.",
    "1": "The Network Operator deploys networking drivers and RDMA plugins for pods. It does not manage NVLink switches.",
    "3": "The device plugin exposes GPUs to pods. It does not monitor or manage NVLink switches."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Mission Control Systems Administration Guide: High-Speed Fabric Management",
    "url": "https://docs.nvidia.com/mission-control/docs/systems-administration-guide/2.0.0/high-speed-fabric-management.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-008",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Observability roles: Prometheus holds time-series metrics, Loki aggregates logs, Grafana displays both",
   "concept": "metrics-vs-logs-observability",
   "stem": "Mission Control's observability stack includes Prometheus, Loki and Grafana, and BCM forwards every node's logs to the head nodes. A new operator asks which tool holds which kind of data. Which pairing is correct?",
   "options": [
    "Prometheus stores time-series metrics such as DCGM GPU readings; Loki aggregates log lines such as driver XID messages; Grafana displays both",
    "Loki stores the GPU metrics, Prometheus collects the system logs, and Grafana repairs nodes when alerts fire",
    "Grafana collects data from every node; Prometheus and Loki are dashboards drawn on top of it",
    "Prometheus and Loki both store logs, while metrics stay only on each node's BMC"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's Mission Control feature matrix describes the observability stack as kube-prometheus-stack plus Loki and a log shipper, covering metrics, logs and alerts. Prometheus scrapes DCGM and BCM exporters; logs are centralized (BCM forwards node logs to the head nodes, where XID errors can be counted). Grafana dashboards query these stores.",
   "whyWrong": {
    "1": "The roles are swapped, and Grafana does not repair anything: it displays data and can send alerts.",
    "2": "Grafana is the visualization layer. Prometheus and Loki are the stores it queries.",
    "3": "Prometheus is a time-series metrics database, and GPU metrics are scraped from exporters such as DCGM Exporter, not kept only on BMCs."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA Mission Control 2.2.0 Feature Support",
    "url": "https://docs.nvidia.com/mission-control/docs/nmc-software-installation-guide/2.2.0/mission-control-feature-support-matrix.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-009",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "trap",
   "tests": "After NVIDIA acquired SchedMD (December 2025), Slurm remains open-source and vendor-neutral",
   "concept": "slurm-schedmd-acquisition",
   "stem": "A university HPC center runs Slurm on a mixed cluster of NVIDIA GPU nodes and CPU-only nodes from several vendors. After hearing that NVIDIA acquired SchedMD, the main developer of Slurm, a manager worries they must now pay for Slurm and run it only on NVIDIA hardware. What is accurate?",
   "options": [
    "Slurm has been folded into NVIDIA Run:ai and is no longer released or supported as a separate product",
    "Slurm now runs only on DGX systems that are managed by Base Command Manager",
    "Slurm has been renamed the NVIDIA Mission Control Scheduler",
    "NVIDIA said it will keep developing and distributing Slurm as open-source, vendor-neutral software"
   ],
   "answer": [
    3
   ],
   "explanation": "In December 2025 NVIDIA acquired SchedMD. NVIDIA said it will continue to develop and distribute Slurm as open-source, vendor-neutral software, widely available across diverse hardware and software environments. For the exam, Slurm's role is unchanged: the batch scheduler for HPC and multi-node AI training.",
   "whyWrong": {
    "0": "Run:ai is NVIDIA's Kubernetes-based orchestration platform. Slurm continues as its own open-source scheduler.",
    "1": "NVIDIA stated the opposite: Slurm stays vendor-neutral and available across hardware.",
    "2": "There is no such rename. Mission Control uses Slurm for workload management, under its own name."
   },
   "lesson": "lessons/L14-1.html#slurm",
   "source": {
    "label": "NVIDIA Blog: NVIDIA Acquires Open-Source Workload Management Provider SchedMD",
    "url": "https://blogs.nvidia.com/blog/nvidia-acquires-schedmd/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-010",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Bin-packing reduces GPU fragmentation so large jobs find whole nodes; spreading balances load for resiliency",
   "concept": "binpack-vs-spread",
   "stem": "A Kubernetes GPU cluster scheduled by KAI Scheduler runs many 1- and 2-GPU jobs. Large 8-GPU training jobs often wait even though the cluster shows 20 free GPUs, because the free GPUs are scattered a few per node. Which placement strategy BEST addresses this?",
   "options": [
    "Spread scheduling, which places each small job on whichever node currently has the lightest GPU load",
    "Bin-packing, which fills partly used nodes first so that whole nodes stay free for the large jobs",
    "Raising every team's GPU quota so that the large jobs can borrow more GPUs",
    "Turning off gang scheduling so the 8-GPU job can start on whichever GPUs happen to be free"
   ],
   "answer": [
    1
   ],
   "explanation": "KAI Scheduler supports bin-packing and spread placement. Bin-packing packs smaller tasks into partly used GPUs and CPUs to combat resource fragmentation; spreading distributes work evenly to keep per-node load low. Its consolidation feature can also move running pods to free contiguous blocks. When scattered free GPUs block big jobs, bin-packing is the fit.",
   "whyWrong": {
    "0": "Spreading balances load and improves resiliency, but it scatters small jobs even more and makes fragmentation worse.",
    "2": "Quota changes do not fix the problem: the free GPUs exist, they are just not on the same node.",
    "3": "A distributed job needs all its workers at once. Starting part of it wastes GPUs and can stall."
   },
   "lesson": "lessons/L14-1.html#runai",
   "source": {
    "label": "NVIDIA Technical Blog: NVIDIA Open Sources Run:ai Scheduler",
    "url": "https://developer.nvidia.com/blog/nvidia-open-sources-runai-scheduler-to-foster-community-collaboration/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-011",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "GPU Feature Discovery labels nodes with GPU product, memory and count so workloads can target GPU types",
   "concept": "gpu-feature-discovery-labels",
   "stem": "A Kubernetes cluster managed by the NVIDIA GPU Operator mixes nodes with H100 GPUs and nodes with L4 GPUs. A team wants its training pods to land only on the H100 nodes, without anyone hand-labelling nodes. What makes this possible?",
   "options": [
    "GPU Feature Discovery, deployed by the GPU Operator, labels each node with its GPU model, memory and count so pods can select by label",
    "The DCGM Exporter, which places pods on nodes according to each GPU's temperature",
    "The NVIDIA Container Toolkit, which moves a pod to another node if the GPU model is wrong",
    "The MIG Manager, which turns L4 GPUs into H100-class instances whenever needed"
   ],
   "answer": [
    0
   ],
   "explanation": "GPU Feature Discovery (GFD), which the GPU Operator deploys alongside Node Feature Discovery, labels nodes with GPU properties such as nvidia.com/gpu.product (for example A100-SXM4-40GB), nvidia.com/gpu.memory, nvidia.com/gpu.family and nvidia.com/gpu.count. Workloads then use a node selector or affinity on those labels.",
   "whyWrong": {
    "1": "DCGM Exporter publishes GPU metrics for Prometheus. It plays no part in pod placement.",
    "2": "The Container Toolkit exposes a node's GPUs inside containers. It does not schedule or move pods.",
    "3": "MIG partitions a supported GPU into smaller instances. It cannot change a GPU's model."
   },
   "lesson": "lessons/L14-1.html#gpu-operator",
   "source": {
    "label": "NVIDIA GPU Operator: GPU Operator with MIG (node labels)",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/23.6.0/gpu-operator-mig.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-012",
   "domain": "OPS",
   "objective": "OPS-2",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "DRA Driver ComputeDomains orchestrate IMEX so pods across compute trays share a multi-node NVLink domain in Kubernetes",
   "concept": "dra-computedomain-mnnvl",
   "stem": "A platform team runs Kubernetes on GB200 NVL72 racks. A distributed training job's pods land on several compute trays, and the job must read and write GPU memory across those trays over NVLink instead of only over the network. What does NVIDIA provide to set this up securely in Kubernetes?",
   "options": [
    "A larger nvidia.com/gpu request in every pod, which makes Kubernetes stretch the NVLink domain across all the trays automatically",
    "GPU time-slicing in the GPU Operator, so pods on different trays take turns on one GPU",
    "An InfiniBand partition key for each job, which carries the NVLink traffic between trays",
    "A ComputeDomain from the NVIDIA DRA Driver for GPUs, which sets up IMEX channels so the pods share an NVLink domain"
   ],
   "answer": [
    3
   ],
   "explanation": "Multi-node NVLink (MNNVL) systems such as GB200 NVL72 need NVIDIA IMEX to map GPU memory securely across operating-system domains. The NVIDIA DRA Driver for GPUs adds a ComputeDomain resource: when a workload requests one, the driver does the setup, injects IMEX channels into the containers and guarantees NVLink reachability between the pods in that domain.",
   "whyWrong": {
    "0": "The device-plugin GPU request counts GPUs on one node. It does not set up cross-node memory sharing.",
    "1": "Time-slicing shares a single GPU on one node. It has nothing to do with NVLink across trays.",
    "2": "P_Keys isolate InfiniBand traffic. NVLink is a separate fabric managed differently."
   },
   "lesson": "lessons/L14-1.html#kubernetes",
   "source": {
    "label": "NVIDIA GPU Operator: NVIDIA DRA Driver for GPUs (ComputeDomains)",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/25.3/dra-cds.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-013",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Run:ai defaults: Workspaces non-preemptible within quota; Training may go over quota but is preemptible; Inference highest priority and not preempted",
   "concept": "runai-workload-types",
   "stem": "In NVIDIA Run:ai, a data scientist opens a Jupyter notebook as a Workspace, launches a fine-tuning run as Training, and deploys the result as Inference. How do the default scheduling behaviors of these three workload types differ?",
   "options": [
    "All three share one priority level, and Run:ai simply runs them first come, first served",
    "Training is never preempted, while Workspaces and Inference are preempted whenever Training needs GPUs",
    "Workspaces stay within quota and are not preempted; Training can use over-quota GPUs but may be preempted; Inference gets top priority and is not preempted",
    "Inference may only run on over-quota GPUs, which makes it the first type to be preempted"
   ],
   "answer": [
    2
   ],
   "explanation": "Run:ai's workload types map to the AI life cycle. Workspaces are non-preemptible by default, which keeps them inside the project's deserved quota. Training can use more than the deserved quota by default; to avoid preemption, request GPUs within quota. Inference receives the highest priority to meet SLAs, cannot be preempted, and can scale replicas.",
   "whyWrong": {
    "0": "Run:ai deliberately treats the three types differently to match each stage of the work.",
    "1": "This reverses the defaults: Inference has the highest priority, and Training is the type that can be preempted.",
    "3": "Inference gets the highest priority for SLA reasons and cannot be preempted."
   },
   "lesson": "lessons/L14-1.html#runai",
   "source": {
    "label": "NVIDIA Run:ai Documentation: Workload Types",
    "url": "https://run-ai-docs.nvidia.com/self-hosted/2.22/workloads-in-nvidia-run-ai/workload-types"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-014",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "trap",
   "tests": "KAI Scheduler: reclaim returns over-quota GPUs across queues by fair share; priority preemption works within one queue",
   "concept": "preemption-vs-reclaim",
   "stem": "Two teams share a cluster scheduled by KAI Scheduler, each with its own queue and quota. Team A is borrowing idle GPUs beyond its quota when Team B submits jobs that fit inside Team B's own quota. Team A's engineers call this 'preemption by priority' and plan to raise their jobs' priority to keep the GPUs. Why is that reasoning wrong?",
   "options": [
    "It is preemption, so higher priority inside Team A's queue will let it keep the borrowed GPUs",
    "KAI Scheduler never takes GPUs back once a job has started, so nothing will happen to Team A",
    "This is reclaim: GPUs return to a queue below its fair share, and job priority inside Team A's queue cannot stop it",
    "Team B must wait until Team A's jobs finish, because borrowed GPUs are guaranteed to a queue once they are allocated"
   ],
   "answer": [
    2
   ],
   "explanation": "In KAI Scheduler, reclaim targets queues that use more than their fair share: the scheduler evicts selected jobs so that resources return to queues below their share. Preemption works within a single queue, where lower-priority jobs can be preempted for higher-priority pending ones. A queue's quota is its guaranteed baseline; anything above it is borrowed.",
   "whyWrong": {
    "0": "Priority preemption works inside a single queue. Taking back over-quota GPUs between queues is reclaim, based on fair share.",
    "1": "KAI Scheduler does reclaim resources from queues that are using more than their fair share.",
    "3": "Only the quota is guaranteed. Over-quota GPUs are borrowed and can be reclaimed."
   },
   "lesson": "lessons/L14-1.html#runai",
   "source": {
    "label": "NVIDIA Technical Blog: NVIDIA Open Sources Run:ai Scheduler",
    "url": "https://developer.nvidia.com/blog/nvidia-open-sources-runai-scheduler-to-foster-community-collaboration/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-015",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "multi",
   "tests": "KAI queue properties: quota = guaranteed baseline, over-quota weight = share of surplus, limit = maximum, priority = order among queues",
   "concept": "kai-queue-properties",
   "stem": "An administrator is defining KAI Scheduler queues for three research groups. Which statements about queue properties are correct? Select all that apply.",
   "options": [
    "Queue priority sets the GPU clock speed used by the jobs in that queue",
    "Over-quota weight decides how surplus resources beyond the quotas are shared among queues that want more",
    "Quota is a hard ceiling, so a queue can never use more than its quota, even when GPUs sit idle",
    "Limit caps the maximum resources the queue can consume",
    "Quota is the baseline amount of resources guaranteed to the queue"
   ],
   "answer": [
    1,
    3,
    4
   ],
   "explanation": "Each KAI Scheduler queue has a quota (the guaranteed baseline), an over-quota weight (surplus resources go to unsatisfied queues in proportion to it), a limit (the maximum the queue may consume) and a queue priority (scheduling order relative to other queues). Fair-share values are recalculated continuously as demand changes.",
   "whyWrong": {
    "0": "Queue priority sets the scheduling order among queues. It has nothing to do with clocks.",
    "2": "That describes the limit. Quota is the guarantee, and queues can go over quota when resources are idle."
   },
   "lesson": "lessons/L14-1.html#runai",
   "source": {
    "label": "NVIDIA Technical Blog: NVIDIA Open Sources Run:ai Scheduler",
    "url": "https://developer.nvidia.com/blog/nvidia-open-sources-runai-scheduler-to-foster-community-collaboration/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-016",
   "domain": "OPS",
   "objective": "OPS-2",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "The NIM Operator's NIMService can create a Horizontal Pod Autoscaler that scales NIM replicas on metrics",
   "concept": "nim-operator-hpa",
   "stem": "A retailer serves a chatbot through an NVIDIA NIM deployed with the NIM Operator on Kubernetes. Traffic triples every evening and falls overnight. The team wants replicas added automatically as load rises and removed as it falls. What should they configure?",
   "options": [
    "Autoscaling in the NIMService resource, which creates a Horizontal Pod Autoscaler driven by metrics such as GPU memory use or request load",
    "A NIMCache resource, which adds replicas by downloading the model ahead of time",
    "MIG on each GPU, so that one replica grows into more GPU instances at night",
    "A Slurm job array that launches extra NIM containers every evening"
   ],
   "answer": [
    0
   ],
   "explanation": "In the NIM Operator, enabling scaling on a NIMService makes the Operator create a Kubernetes Horizontal Pod Autoscaler, configured with minimum and maximum replicas, metrics and scaling behavior. NVIDIA lists per-pod resource metrics, custom metrics such as GPU memory usage, and object metrics such as NIM request counts or KV cache use as scaling signals.",
   "whyWrong": {
    "1": "NIMCache pre-downloads model files so pods start faster. It does not change the replica count.",
    "2": "MIG is a fixed partitioning of a GPU. It does not add or remove replicas with load.",
    "3": "Slurm arrays are for batch jobs. Load-driven scaling of a Kubernetes service is the HPA's job."
   },
   "lesson": "lessons/L14-1.html#kubernetes",
   "source": {
    "label": "NVIDIA NIM Operator: Managing NIM Services",
    "url": "https://docs.nvidia.com/nim-operator/1.0.1/service.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-017",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "'SW Power Cap' clock event reason means clocks were lowered to stay within the power limit, not a thermal or hardware fault",
   "concept": "clock-event-sw-power-cap",
   "stem": "During a large training run, one node's GPUs report SM clocks well below their maximum. GPU temperatures are normal, there are no XID errors, and nvidia-smi shows 'SW Power Cap: Active' under the clock event reasons. A technician wants to open a hardware return for overheating. What is the BEST reading of this data?",
   "options": [
    "The GPUs are overheating and hardware thermal slowdown is engaged, so the cooling must be replaced",
    "The GPUs are drawing up to their set power limit, so the driver lowered clocks to stay under it; review power limits or profiles, not cooling",
    "The GPUs are idle, so their clocks dropped because the training job has already finished",
    "A failing PCIe link is throttling the GPU clocks, so every GPU must be reseated"
   ],
   "answer": [
    1
   ],
   "explanation": "nvidia-smi explains SW Power Cap as the software power-scaling algorithm reducing clocks below the requested clocks because the GPU is consuming too much power. It is expected under heavy load when a power limit or site power profile is in force, so check the configured limit rather than the cooling. HW Slowdown and HW Thermal Slowdown are the hardware reasons. Older tools call these 'clock throttle reasons'.",
   "whyWrong": {
    "0": "That would appear as HW Thermal Slowdown, with high temperatures. Here temperatures are normal and the reason is SW Power Cap.",
    "2": "Idle is a separate clock event reason, and the job is still running.",
    "3": "PCIe link problems do not appear as the SW Power Cap reason."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA nvidia-smi documentation",
    "url": "https://docs.nvidia.com/deploy/nvidia-smi/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-018",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "hard",
   "type": "compare",
   "tests": "Framebuffer used = memory capacity allocated; DRAM active = fraction of cycles the memory interface is moving data",
   "concept": "fb-used-vs-dram-active",
   "stem": "A dashboard shows one GPU with framebuffer used at 95% of capacity, while DCGM's DRAM active metric for the same GPU reads only 10%. A manager concludes the GPU's memory is 'maxed out'. What does each metric actually measure?",
   "options": [
    "Both measure memory bandwidth, so the 10% reading must be a sampling error",
    "Framebuffer used measures memory bandwidth, and DRAM active measures how much memory is allocated",
    "DRAM active measures the host CPU's memory, so it says nothing about the GPU",
    "Framebuffer used is how much memory capacity is allocated; DRAM active is how often the memory interface is busy moving data, so memory is mostly reserved but lightly used"
   ],
   "answer": [
    3
   ],
   "explanation": "DCGM's framebuffer fields report used, free and total GPU memory capacity. The DRAM active profiling metric measures the fraction of cycles in which device-memory traffic was present. Memory can be allocated without being heavily accessed, so a full framebuffer with low DRAM activity means capacity is reserved but bandwidth is not the bottleneck.",
   "whyWrong": {
    "0": "Only DRAM active relates to bandwidth use. Framebuffer used is about capacity.",
    "1": "This swaps the two. Framebuffer used is capacity in MB; DRAM active is the share of cycles with memory traffic.",
    "2": "DRAM active is a GPU profiling metric for the GPU's own device memory."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM documentation: Profiling module",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/profiling.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-019",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "DCGM NVLink throughput counters show whether intra-server GPU-to-GPU traffic is saturating NVLink",
   "concept": "nvlink-throughput-counters",
   "stem": "An 8-GPU tensor-parallel inference job on an HGX server runs slower than expected. SM activity is moderate on every GPU and no clock event reason is active. The team suspects the GPU-to-GPU exchanges inside the server are the bottleneck. Which telemetry should they check first to confirm it?",
   "options": [
    "DCGM's NVLink throughput counters for each GPU, to see whether NVLink traffic is near the links' capacity",
    "The InfiniBand port counters in UFM, because all of the GPU-to-GPU traffic in the job crosses the InfiniBand fabric",
    "The PCIe replay counts, because tensor parallelism inside a server always runs over PCIe",
    "The GPU fan speeds, because NVLink bandwidth drops whenever the fans spin faster"
   ],
   "answer": [
    0
   ],
   "explanation": "DCGM exposes NVLink throughput fields per link and in aggregate (plus NVLink transmit and receive byte counters among its profiling metrics). Inside an HGX server, tensor-parallel traffic moves between GPUs over NVLink through NVSwitch, so comparing these counters with the links' capacity shows whether communication is the limit.",
   "whyWrong": {
    "1": "Tensor-parallel traffic inside one HGX server travels over NVLink and NVSwitch, not over InfiniBand.",
    "2": "On HGX systems the GPUs talk to each other over NVLink. PCIe replays indicate link errors, not NVLink load.",
    "3": "Fan speed has nothing to do with NVLink bandwidth."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM documentation: Field Identifiers",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/reference/field-identifiers.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-020",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Job energy comes from the change in DCGM's cumulative GPU energy counter (mJ), not from power snapshots or rated power x time",
   "concept": "gpu-energy-counter",
   "stem": "A sustainability team wants to know how much energy each training job's GPUs use, to report energy per trained model. Which measurement approach is MOST accurate?",
   "options": [
    "Multiply each GPU's rated maximum power by the job's run time",
    "Take one power reading halfway through the job and multiply it by the run time",
    "Divide the rack PDU's total kWh for the month by the number of training jobs that ran on that rack's GPUs",
    "Read DCGM's cumulative energy counter for the job's GPUs at job start and end, and take the difference"
   ],
   "answer": [
    3
   ],
   "explanation": "DCGM's total energy consumption field is a counter of the energy the GPU has used, in millijoules, since the driver was last loaded. The difference between two readings gives the energy for that window; DCGM job statistics also report energy consumed per job. Power usage, by contrast, is an instantaneous reading in watts. This covers GPU energy only, not the whole facility.",
   "whyWrong": {
    "0": "GPUs rarely draw their maximum power the whole time, so this overstates energy use.",
    "1": "A single snapshot misses how power changes over the job, such as data loading pauses and checkpoints.",
    "2": "That mixes in other equipment and assumes every job used the same energy."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM API: Field Identifiers",
    "url": "https://docs.nvidia.com/datacenter/dcgm/3.1/dcgm-api/dcgm-api-field-ids.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-021",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "OPS-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "DCGM job statistics, started and stopped in the scheduler prolog and epilog, give per-job GPU reports without code changes",
   "concept": "dcgm-job-statistics",
   "stem": "Users of a shared Slurm cluster want a report after each job showing how busy their GPUs were, how much GPU memory they used and whether any GPU errors occurred. They do not want to change their training code. What can the administrators set up?",
   "options": [
    "nvidia-smi commands that each user adds to their own job script, with the output emailed to the administrators",
    "DCGM job statistics, started in the Slurm prolog and stopped in the epilog for the job's group of GPUs",
    "UFM reports, which list per-job GPU usage collected from the InfiniBand switches",
    "NVSM stress tests run on each node after every job finishes"
   ],
   "answer": [
    1
   ],
   "explanation": "DCGM can summarize GPU activity for a caller-defined scheduler job. The administrator tells DCGM when a job starts and stops, typically from the scheduler's prolog and epilog, and DCGM records statistics for the job's GPU group in the background. The report covers execution time, utilization, memory, power and energy, and errors, and the user's workload needs no modification.",
   "whyWrong": {
    "0": "That depends on every user editing their scripts, and it produces scattered, inconsistent reports.",
    "2": "UFM sees the InfiniBand fabric. It has no view of per-GPU utilization or memory.",
    "3": "Stress tests load the hardware to check health. They do not report what a user's job did."
   },
   "lesson": "lessons/L13-1.html#workloads",
   "source": {
    "label": "NVIDIA DCGM documentation: Process and Job Statistics",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/learn/core-services/process-and-job-statistics.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-022",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "DCGM policies watch conditions such as double-bit ECC, PCIe and NVLink errors, thermal and power limits, and notify when violated",
   "concept": "dcgm-policy-notifications",
   "stem": "An operations team wants to hear right away when any GPU in a node reports a double-bit ECC error, NVLink errors or a burst of PCIe replays, instead of finding out from a nightly report. Which approach BEST meets this?",
   "options": [
    "Run a full DCGM active diagnostic on every GPU once an hour",
    "Schedule nvidia-smi to write every GPU field to a file each night",
    "Set DCGM policies for those conditions on the GPU group and register for notifications, which fire as soon as a violation is seen",
    "Lower the GPUs' power limits so that these errors happen less often"
   ],
   "answer": [
    2
   ],
   "explanation": "A DCGM policy defines conditions that trigger notifications for a group of GPUs, including double-bit ECC errors, PCIe errors or replays, NVLink errors, thermal and power thresholds, retired-page counts and XID errors. Notifications can go to the console, a file or a callback. Note that DCGM 4.6 keeps legacy policy 'actions' only for reporting, so pair notifications with your own response, such as draining the node.",
   "whyWrong": {
    "0": "Active diagnostics load the GPUs and need them to themselves. They are for testing, not continuous alerting during jobs.",
    "1": "That is exactly the delayed nightly report the team wants to replace.",
    "3": "Power limits do not alert anyone, and they do not prevent memory, NVLink or PCIe faults."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM documentation: dcgmi policy",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/reference/command-line-reference/dcgmi/dcgmi-policy.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-023",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Allocation is not utilization: idle allocated GPUs, per-GPU utilization and SM activity reveal reserved-but-unused GPUs",
   "concept": "idle-allocated-gpus",
   "stem": "A platform team's NVIDIA Run:ai dashboard shows every GPU allocated to a workload. Users say the cluster is 'full', while finance asks why GPU utilization is low. Which measures help explain the gap? Select all that apply.",
   "options": [
    "SM activity from DCGM profiling metrics, to see how much of each busy GPU's compute is really used",
    "GPU utilization per GPU, compared with the number of GPUs allocated",
    "Idle allocated GPUs: GPUs assigned to workloads that are not actually doing work",
    "The total GPU count in the cluster, which on its own shows whether allocated GPUs are busy",
    "The number of nodes in the Ready state, because ready nodes are always fully used"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "Run:ai reports allocated GPUs, idle allocated GPU devices and GPU utilization per GPU, and can add DCGM profiling metrics such as SM activity once they are enabled. Allocation shows reservations; utilization shows real work. A large gap, often from notebooks holding GPUs while idle, points to policies such as limits on idle workspaces or fractional GPUs.",
   "whyWrong": {
    "3": "The total count tells you capacity, not whether the allocated GPUs are doing anything.",
    "4": "Ready means a node can accept work. It says nothing about how much work it is doing."
   },
   "lesson": "lessons/L13-1.html#workloads",
   "source": {
    "label": "NVIDIA Run:ai Documentation: Metrics and Telemetry",
    "url": "https://run-ai-docs.nvidia.com/self-hosted/2.21/platform-management/monitor-performance/metrics"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-024",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "hard",
   "type": "multi",
   "tests": "PCIe link generation and width can drop at idle; DCGM PCIe diagnostics catch real downtraining and replays; persistent low width points to the physical path",
   "concept": "pcie-link-downtraining",
   "stem": "A newly installed GPU server boots cleanly, but nvidia-smi shows one idle GPU's PCIe link at a lower generation than its maximum. The technician is unsure whether this is a fault. Which statements are correct? Select all that apply.",
   "options": [
    "PCIe link speed only affects NVLink bandwidth, so it can be ignored on HGX systems",
    "A link that stays narrower than expected, such as x8 instead of x16, during transfers calls for checking seating, risers and slots against the platform design",
    "DCGM diagnostics include a PCIe test that fails a link whose negotiated generation or width is below a set minimum, or that shows too many replays",
    "Any PCIe reading below the maximum means the GPU must be replaced at once",
    "The current PCIe generation and width can drop while a GPU is idle, so a low reading at idle alone does not prove a fault"
   ],
   "answer": [
    1,
    2,
    4
   ],
   "explanation": "nvidia-smi documents that the current link generation and width may be reduced when the GPU is not in use. DCGM's PCIe diagnostic plugin checks host-to-GPU and peer-to-peer paths and flags link downtraining, low bandwidth, excessive replays and data corruption; it fails a link below the configured minimum generation or width, so set those minimums to what the platform should negotiate.",
   "whyWrong": {
    "0": "PCIe carries host-to-GPU transfers such as data loading and paths to NICs and storage. NVLink is a separate link.",
    "3": "Reduced generation at idle is normal power saving. Diagnose under the right conditions before replacing anything."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "NVIDIA DCGM documentation: PCIe - GPU Bandwidth Plugin",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/reference/diagnostics/plugins/pcie.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-025",
   "domain": "OPS",
   "objective": "OPS-4",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Air-gapped vGPU licensing uses an on-premises DLS instance (an HA pair is possible); CLS requires reaching the NVIDIA Licensing Portal",
   "concept": "nls-dls-air-gapped",
   "stem": "A defense contractor is deploying VMs with NVIDIA vGPU in a data center that has no internet connection. The VMs need licenses served over the local network, with failover if one license server goes down. Which licensing setup is MOST appropriate?",
   "options": [
    "A Cloud License Service (CLS) instance, since it is hosted by NVIDIA and needs no local server",
    "No license server at all, because vGPU features run unlicensed on air-gapped networks",
    "An on-site Delegated License Service (DLS) instance, ideally an HA pair, loaded with licenses downloaded from the NVIDIA Licensing Portal",
    "One CLS and one DLS instance joined in a single HA cluster for redundancy"
   ],
   "answer": [
    2
   ],
   "explanation": "The NVIDIA License System serves licenses from a CLS instance (hosted on the NVIDIA Licensing Portal) or a DLS instance (hosted on premises and fully disconnected from the portal). With DLS you download licenses from the portal and upload them to the instance; registration also works for air-gapped networks. High availability uses two DLS instances in a failover configuration.",
   "whyWrong": {
    "0": "A CLS instance lives on the NVIDIA Licensing Portal, so clients must be able to reach it over the internet.",
    "1": "vGPU features still need licenses offline; DLS or node-locked licensing provides them.",
    "3": "NVIDIA does not allow mixing CLS and DLS instances in an HA cluster; every member must be a DLS instance."
   },
   "lesson": "lessons/L05-1.html#vgpu-arch",
   "source": {
    "label": "NVIDIA License System: Delegated License Service User Guide",
    "url": "https://docs.nvidia.com/license-system/dls/3.1.4/nvidia-dls-user-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-026",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "medium",
   "type": "trap",
   "tests": "vGPU C-series profiles are for compute and AI workloads; Q-series is for virtual workstations and B-series for virtual desktops",
   "concept": "vgpu-c-series-profiles",
   "stem": "An administrator creating vGPUs for VMs that will fine-tune and serve AI models sees profile names such as H100-20C, A40-8Q and A16-2B. A colleague insists the 'Q' profiles are best for AI because Q stands for 'quantum-class compute'. Which profile series is intended for compute-intensive AI workloads?",
   "options": [
    "Q-series, because Q profiles deliver the highest compute performance of any vGPU profile series",
    "B-series, because it is the business tier with the largest frame buffer",
    "Any series, since the letter only changes the maximum display resolution",
    "C-series, designed for compute-intensive server workloads such as AI, deep learning and HPC"
   ],
   "answer": [
    3
   ],
   "explanation": "vGPU types are grouped into series by workload class. C-series profiles target compute-intensive server workloads such as AI, deep learning and HPC, and NVIDIA vGPU for Compute is licensed only through NVIDIA AI Enterprise. Q-series serves virtual workstations, B-series virtual desktops and A-series virtual applications. Each type has a fixed amount of frame buffer.",
   "whyWrong": {
    "0": "Q-series profiles are for virtual workstations running professional graphics (RTX vWS). The 'quantum' meaning is made up.",
    "1": "B-series profiles are for virtual desktops (vPC) and have small frame buffers.",
    "2": "The series letter sets the workload class and license, not just display settings."
   },
   "lesson": "lessons/L05-1.html#vgpu-arch",
   "source": {
    "label": "NVIDIA AI Enterprise User Guide: virtual GPU types",
    "url": "https://docs.nvidia.com/ai-enterprise/1.8/user-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-027",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "vGPU schedulers: best effort (default, variable), equal share (equal among running vGPUs), fixed share (constant, SLA-style)",
   "concept": "vgpu-scheduler-policies",
   "stem": "Four VMs share one GPU through time-sliced vGPU. One tenant pays for a guaranteed share and complains that its throughput drops whenever the other VMs are busy and jumps when they go idle. Which vGPU scheduling policy BEST gives that tenant a predictable, constant share?",
   "options": [
    "Fixed share, which keeps each vGPU's share of GPU time constant even when other vGPUs go idle or are added",
    "Best effort, the default, which lets busy VMs use the cycles that idle VMs leave unused",
    "Equal share, which divides the GPU time equally among whichever of the VMs happen to be running at that moment",
    "A shorter time slice for every VM, which guarantees each one a minimum share of the GPU"
   ],
   "answer": [
    0
   ],
   "explanation": "Time-sliced vGPUs offer three schedulers. Best effort, the default, reserves nothing; idle VMs cede their slots, so performance varies with neighbors. Equal share divides GPU time equally among running vGPUs, so shares shift as VMs start or stop. Fixed share gives each vGPU a constant share regardless of the others, which suits SLA workloads. MIG-backed vGPUs do not use these schedulers because they have dedicated hardware.",
   "whyWrong": {
    "1": "Best effort is what causes the swings: it reserves nothing and hands idle VMs' time to busy ones.",
    "2": "Each VM's share still changes as VMs start and stop, so it is not constant.",
    "3": "Time-slice length trades latency against throughput. It does not reserve a share for anyone."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "NVIDIA AI Enterprise: vGPU Scheduling Policies",
    "url": "https://docs.nvidia.com/ai-enterprise/release-8/8.1/infra-software/vgpu/features/scheduling.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-028",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "compare",
   "tests": "Time-sliced vGPU shares compute in turns but gives each vGPU a fixed, reserved frame buffer slice; memory is not overcommitted",
   "concept": "vgpu-framebuffer-reserved",
   "stem": "On a GPU shared through time-sliced vGPU, how are compute time and GPU memory (frame buffer) handled for each VM?",
   "options": [
    "Both compute and memory are shared dynamically, so an idle VM's memory is lent to the busy VMs",
    "Compute engines are shared in turns between VMs, while each vGPU gets its own fixed slice of frame buffer, reserved from creation until the vGPU is destroyed",
    "Each VM gets dedicated compute engines, while the memory is pooled and handed out on demand",
    "Memory can be overcommitted, so the vGPUs together may receive more frame buffer than the GPU has"
   ],
   "answer": [
    1
   ],
   "explanation": "Each vGPU behaves like a GPU with a fixed frame buffer carved from the physical GPU when the vGPU is created, and that memory stays reserved until the vGPU is destroyed. The total allocated to vGPUs must not exceed the physical frame buffer. With time-sliced vGPU, VMs take turns on the GPU's engines. So choose a profile whose frame buffer fits the model.",
   "whyWrong": {
    "0": "Frame buffer is not lent out. Each vGPU keeps its own fixed slice.",
    "2": "This is reversed: compute is time-shared, and memory is the part that is fixed per vGPU.",
    "3": "The total frame buffer given to vGPUs cannot exceed the physical GPU's memory."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "NVIDIA AI Enterprise: NVIDIA vGPU for Compute Overview",
    "url": "https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/overview.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-029",
   "domain": "OPS",
   "objective": "OPS-4",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Confidential Computing on Hopper and Blackwell GPUs protects data in use from the host and hypervisor through an attested confidential VM",
   "concept": "gpu-confidential-computing",
   "stem": "A hospital wants to run an AI model on patient records inside a VM on a GPU server operated by a cloud provider. Its security team requires that the provider's hypervisor and administrators cannot read the data or the model while they are being processed in CPU or GPU memory. Which NVIDIA capability addresses this?",
   "options": [
    "NVIDIA Confidential Computing on Hopper or Blackwell GPUs, with the GPU passed to an attested confidential VM",
    "MIG, because its hardware partitions prevent the hypervisor and the provider's administrators from reading GPU memory",
    "Encrypting the dataset on disk and protecting it in transit with TLS",
    "Fixed-share vGPU scheduling, which hides each VM's work from the other VMs"
   ],
   "answer": [
    0
   ],
   "explanation": "Confidential computing protects data in use by computing inside a hardware-based, attested trusted execution environment. Hopper was the first GPU with this capability and Blackwell extends it. A GPU passed through to a confidential VM on an AMD SEV-SNP or Intel TDX host extends that protection to GPU memory and to CPU-GPU transfers, and attestation verifies the GPU before use.",
   "whyWrong": {
    "1": "MIG isolates tenants on the same GPU from each other. It does not hide data from the host or hypervisor.",
    "2": "That protects data at rest and in transit, but the data is in the clear while it is being processed.",
    "3": "A scheduler decides how GPU time is shared. It provides no confidentiality."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Confidential Computing: Virtual Machines",
    "url": "https://docs.nvidia.com/confidential-computing/virtual-machines/v1.0.0"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-030",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "medium",
   "type": "trap",
   "tests": "Virtualized AI on vSphere with NVIDIA AI Enterprise vGPU runs at near bare-metal performance; 'virtualization always costs a lot' is wrong",
   "concept": "vgpu-near-bare-metal",
   "stem": "A CIO rejects running AI training in VMware vSphere VMs with NVIDIA vGPU, arguing that 'virtualization always costs a big chunk of GPU performance, so AI must run on bare metal'. According to NVIDIA, what is the more accurate view?",
   "options": [
    "The CIO is right: VMs lose about half of GPU throughput, so only inference is practical in them",
    "With NVIDIA AI Enterprise on vSphere, virtualized AI runs at near bare-metal performance, including multi-node training",
    "VMs reach GPUs only through CPU emulation, so training in a VM is not supported",
    "Near bare-metal speed applies only to virtual graphics desktops, because compute and AI training workloads cannot use vGPU at all"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA states that NVIDIA AI Enterprise lets virtual workloads run at near bare-metal performance on vSphere, and that distributed deep learning training scales across nodes with performance indistinguishable from bare metal. The trap is the absolute word 'always'; virtualization still needs planning (for example CPU cores per VM) but does not impose a large GPU penalty.",
   "whyWrong": {
    "0": "NVIDIA reports near bare-metal results for virtualized training, so a large fixed penalty is not expected.",
    "2": "vGPU gives VMs direct access to the GPU through the NVIDIA driver; nothing is emulated on the CPU.",
    "3": "Compute workloads use C-series vGPU profiles, which exist for AI, deep learning and HPC."
   },
   "lesson": "lessons/L05-1.html#vgpu-benefits",
   "source": {
    "label": "NVIDIA Blog: NVIDIA and VMware Deliver AI-Ready Enterprise Platform",
    "url": "https://blogs.nvidia.com/blog/vmware-ai-ready-enterprise-platform/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-031",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "multi",
   "tests": "vGPU host prerequisites: SR-IOV and VT-d/IOMMU enabled in BIOS, Virtual GPU Manager on the hypervisor, Fabric Manager on HGX",
   "concept": "vgpu-host-prereqs",
   "stem": "A team is preparing an HGX H200 server to host VMs that use NVIDIA vGPU for Compute. Which steps belong on the host before any VM receives a vGPU? Select all that apply.",
   "options": [
    "Install Fabric Manager, which HGX multi-GPU configurations require",
    "Install the NVIDIA Virtual GPU Manager on the hypervisor",
    "Enable SR-IOV and VT-d/IOMMU in the server BIOS",
    "Install the vGPU guest driver on the hypervisor instead of in each VM",
    "Disable hyperthreading in the BIOS, which NVIDIA requires for vGPU hosts"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "For GPUs based on the Ampere architecture or later, NVIDIA's host setup requires SR-IOV and VT-d/IOMMU enabled in the BIOS (along with hyperthreading enabled and a high-performance power profile). The Virtual GPU Manager is installed on the hypervisor, and Fabric Manager is required for HGX multi-GPU configurations. Each VM then gets the vGPU guest driver and a license.",
   "whyWrong": {
    "3": "The guest driver goes inside each VM. The hypervisor gets the Virtual GPU Manager.",
    "4": "NVIDIA's recommended host settings list hyperthreading as enabled."
   },
   "lesson": "lessons/L05-1.html#vgpu-arch",
   "source": {
    "label": "NVIDIA AI Enterprise: vGPU for Compute Host Setup",
    "url": "https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/installation/host-setup.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DO-032",
   "domain": "OPS",
   "objective": "OPS-4",
   "secondary": [
    "OPS-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "The GPU Operator uses the nvidia.com/gpu.workload.config node label (container, vm-passthrough, vm-vgpu) to deploy one GPU workload type per node",
   "concept": "gpu-operator-workload-config",
   "stem": "A company runs Kubernetes with KubeVirt so that containers and GPU-accelerated VMs share one cluster. On worker node A they want GPU containers, on node B VMs with whole GPUs passed through, and on node C VMs with vGPUs. How does the NVIDIA GPU Operator know what to deploy on each node?",
   "options": [
    "The Operator installs every driver stack on every node, so one node can run containers, passthrough VMs and vGPU VMs at the same time",
    "The Operator installs the vGPU guest driver inside each KubeVirt VM automatically",
    "Run:ai queues decide each node's driver stack, so the GPU Operator is not involved",
    "Each node gets the nvidia.com/gpu.workload.config label (container, vm-passthrough or vm-vgpu), and the Operator deploys to match"
   ],
   "answer": [
    3
   ],
   "explanation": "With sandbox workloads enabled, the GPU Operator reads the nvidia.com/gpu.workload.config label on each worker node: container (the default), vm-passthrough or vm-vgpu. A container node gets the data center driver stack, a passthrough node gets the VFIO components, and a vGPU node gets the vGPU Manager and vGPU Device Manager. A node runs one workload type, and drivers inside VMs are not automated.",
   "whyWrong": {
    "0": "A GPU worker node runs only one kind of GPU workload: containers, passthrough VMs or vGPU VMs.",
    "1": "The GPU Operator does not install drivers inside KubeVirt VMs; the VM owner does that.",
    "2": "Run:ai queues govern scheduling and quotas. The node label tells the GPU Operator which software to deploy."
   },
   "lesson": "lessons/L14-1.html#gpu-operator",
   "source": {
    "label": "NVIDIA GPU Operator: GPU Operator with KubeVirt",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/26.3/gpu-operator-kubevirt.html"
   },
   "verified": "2026-12-15"
  }
 ]
};
