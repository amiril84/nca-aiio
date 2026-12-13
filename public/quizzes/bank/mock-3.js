/* NCA-AIIO Master Study Hub: question bank mock-3. Original questions; facts checked on NVIDIA sites 2026-12-04. */
window.QUIZ_BANK = {
 "id": "mock-3",
 "title": "Mock exam 3",
 "prefix": "M3",
 "description": "Full-length practice exam covering the whole NCA-AIIO blueprint: 50 questions in the exam's domain weights.",
 "built": "2026-12-04",
 "questions": [
  {
   "id": "M3-001",
   "domain": "EAK",
   "objective": "EAK-1",
   "secondary": [
    "OPS-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "GPU Operator automates the per-node GPU stack (driver, toolkit, device plugin, DCGM Exporter) on Kubernetes",
   "concept": "gpu-operator-automation",
   "stem": "A platform team is adding 40 new GPU worker nodes to an existing Kubernetes cluster. They do not want to hand-install and version-match the GPU driver, container runtime hooks, device plugin and GPU metrics exporter on every node. Which NVIDIA component should they deploy?",
   "options": [
    "The NVIDIA GPU Operator, which runs those node components as managed containers",
    "NVIDIA Base Command Manager, which places the pods onto the new nodes",
    "The NVIDIA Network Operator, which installs RDMA drivers and secondary pod networks",
    "The NVIDIA NIM Operator, which caches models and autoscales inference services"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's GPU Operator documentation says a default install deploys the GPU driver, NVIDIA Container Toolkit, Kubernetes device plugin, DCGM Exporter and MIG Manager as pods on every GPU worker node, plus GPU Feature Discovery for node labels. New nodes that join get the same stack automatically.",
   "whyWrong": {
    "1": "BCM provisions clusters (OS images, Slurm or Kubernetes deployment). It is not the pod scheduler, and the per-node GPU software inside Kubernetes is what the GPU Operator automates.",
    "2": "The Network Operator handles networking pieces such as the DOCA-OFED driver and RDMA device plugins. It does not install the GPU driver, device plugin or DCGM Exporter.",
    "3": "The NIM Operator manages NIM microservices on a cluster whose GPU nodes already work. It sits above the GPU Operator, not in place of it."
   },
   "lesson": "lessons/L14-1.html#gpu-operator",
   "source": {
    "label": "NVIDIA GPU Operator: Installing the GPU Operator",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/getting-started.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-002",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "trap",
   "tests": "CUDA is a software platform and programming model, not just the name of GPU cores",
   "concept": "cuda-platform-vs-cores",
   "stem": "During a design review, a manager says: \"CUDA is just the name for the small cores on the GPU, so it's a hardware detail; our software team doesn't need to plan for it.\" What is the most accurate correction?",
   "options": [
    "He is right: CUDA means only the cores, and frameworks reach the GPU through the operating system",
    "CUDA is NVIDIA's parallel computing platform and programming model, which frameworks build on",
    "CUDA is a networking library that moves data between GPUs in different servers",
    "CUDA is a new language that replaced C++ and must be learned before using any framework"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA defines CUDA as a parallel computing platform and programming model, launched in 2006, that lets software harness the GPU. It includes the toolkit, compiler, runtime and a large set of CUDA-X libraries. 'CUDA cores' names the GPU's general-purpose processing units, which is why people mix the two up.",
   "whyWrong": {
    "0": "Frameworks such as PyTorch reach the GPU through CUDA and CUDA-X libraries, not around them. 'CUDA cores' is a hardware term named after the platform, which is the look-alike trap.",
    "2": "That describes NCCL and the network fabric it uses. CUDA is the general GPU computing platform that NCCL itself is built on.",
    "3": "CUDA extends languages such as C, C++ and Fortran. Most AI developers use it indirectly through frameworks and never write CUDA code themselves."
   },
   "lesson": "lessons/L05-1.html#stack",
   "source": {
    "label": "NVIDIA CUDA Programming Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-programming-guide/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-003",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Order of the AI software stack: GPU, driver, CUDA, CUDA-X, framework, application",
   "concept": "stack-layer-order",
   "stem": "Which ordering correctly lists the layers of a GPU-accelerated deep learning software stack, from the bottom (closest to the hardware) to the top?",
   "options": [
    "GPU → framework (e.g. PyTorch) → CUDA-X libraries (e.g. cuDNN) → CUDA runtime → NVIDIA driver → AI application",
    "GPU → CUDA → NVIDIA driver → framework (e.g. PyTorch) → CUDA-X libraries → AI application",
    "NVIDIA driver → GPU → CUDA-X libraries → CUDA → AI application → framework (e.g. PyTorch)",
    "GPU → NVIDIA driver → CUDA → CUDA-X libraries (e.g. cuDNN) → framework (e.g. PyTorch) → AI application"
   ],
   "answer": [
    3
   ],
   "explanation": "Each layer uses the one below it. The driver exposes the GPU to the operating system; CUDA provides the programming platform; CUDA-X libraries (cuDNN, cuBLAS, NCCL and many more) provide tuned building blocks; frameworks call those libraries; applications are built with the frameworks. NGC containers package the upper layers, but the driver stays on the host.",
   "whyWrong": {
    "0": "Frameworks sit near the top and call down into libraries and CUDA. Putting the framework right above the hardware reverses the stack.",
    "1": "The driver comes before CUDA, because CUDA needs the driver to reach the GPU, and libraries such as cuDNN sit below the framework that calls them.",
    "2": "Hardware is the bottom layer, and applications are built on frameworks, not underneath them."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "What Is CUDA? (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/what-is-cuda-2/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-004",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "LLM inference memory = weights + KV cache that grows with context length and concurrency",
   "concept": "kv-cache-memory",
   "stem": "A team sized an LLM inference server by checking that the model's weights fit in GPU memory with 20% to spare. In production, users paste long documents and concurrency rises, and requests start failing for lack of GPU memory. What did the sizing leave out?",
   "options": [
    "Optimizer states and gradients, which inference keeps in memory just as training does",
    "The training dataset, which has to be loaded into GPU memory before serving starts",
    "The KV cache, which grows with context length and the number of concurrent requests",
    "CUDA kernel code, which grows larger as more users connect to the server"
   ],
   "answer": [
    2
   ],
   "explanation": "While generating, an LLM keeps the attention keys and values of every token so it does not recompute them. NVIDIA's inference guides note that this KV cache grows roughly linearly with batch size and sequence length, so long prompts and many concurrent users can exhaust memory even when the weights fit. Sizing must cover weights plus KV cache at the expected context length and concurrency.",
   "whyWrong": {
    "0": "Optimizer states and gradients exist only during training. Inference runs the forward pass and does not store them.",
    "1": "Serving does not need the training data at all. It needs the weights plus working memory for the requests in flight.",
    "3": "Kernel code is small and fixed in size compared with the weights. It does not grow with users or prompt length."
   },
   "lesson": "lessons/L02-1.html#train-infer",
   "source": {
    "label": "Mastering LLM Techniques: Inference Optimization (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-005",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Delay before the first word appears is TTFT; the streaming gap is ITL",
   "concept": "ttft-latency",
   "stem": "Users of an internal chat assistant complain that after pressing Enter they wait several seconds before any words appear, although the reply then streams quickly. Which inference metric captures this complaint?",
   "options": [
    "Inter-token latency (ITL)",
    "Total output tokens per second for the whole system",
    "Time to first token (TTFT)",
    "Time to convergence of the training run"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's NIM benchmarking guide defines TTFT as the time from submitting a query to receiving the first token. It includes queuing, the prefill step that processes the whole prompt and builds the KV cache, and network time, so long prompts raise it. ITL measures the steady stream that follows.",
   "whyWrong": {
    "0": "ITL is the gap between tokens once output has started. Users say the streaming is quick, so ITL is not the issue.",
    "1": "System throughput measures how much the whole service produces, not how long one user waits for the first word.",
    "3": "That is a training metric. The assistant is already trained; this is an inference latency question."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA NIM LLM Benchmarking: Metrics",
    "url": "https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-006",
   "domain": "EAK",
   "objective": "EAK-2",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "hard",
   "type": "multi",
   "tests": "Long training runs need regular checkpoints, automatic restart and quick node replacement",
   "concept": "checkpoint-restart",
   "stem": "A 3-week pretraining run spans 256 nodes. At this scale some node is expected to fail every few days, and one failure stops the whole synchronous job. Which practices limit how much work is lost? Select all that apply.",
   "options": [
    "Running inference on the partly trained model after each failure to rebuild the lost weights",
    "Restarting the job automatically from the last good checkpoint once a crash or hang is detected",
    "Saving checkpoints regularly, ideally asynchronously, to fast storage so the job can resume from the latest one",
    "Switching checkpoints off so storage I/O never slows the training steps",
    "Keeping spare nodes or fast node replacement so the restarted job does not wait for a repair"
   ],
   "answer": [
    1,
    2,
    4
   ],
   "explanation": "A long training job holds its state in one place, so it needs fault tolerance that inference usually does not. NVIDIA's NeMo resiliency features, from the NVIDIA Resiliency Extension, include fault tolerance that resumes from the last checkpoint plus local and asynchronous checkpointing. Fast storage keeps checkpoint writes short, and spare capacity lets the restart happen quickly.",
   "whyWrong": {
    "0": "Inference cannot recover lost progress. Only a saved checkpoint holds the weights and optimizer state needed to resume.",
    "3": "Without checkpoints any failure sends the job back to the start. NVIDIA's tools make checkpoints cheaper (for example asynchronous saves) rather than removing them."
   },
   "lesson": "lessons/L09-1.html#lifecycle",
   "source": {
    "label": "NVIDIA NeMo Framework User Guide: Resiliency Features",
    "url": "https://docs.nvidia.com/nemo-framework/user-guide/latest/resiliency.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-007",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Learning actions by trial and error from rewards is reinforcement learning",
   "concept": "reinforcement-learning",
   "stem": "A warehouse robot must learn to pick oddly shaped parcels. No labelled dataset of correct grasps exists, so engineers let the robot try thousands of grasps in simulation and give each attempt a higher score when the parcel is lifted without being dropped. Which kind of machine learning is this?",
   "options": [
    "Supervised learning",
    "Reinforcement learning",
    "Unsupervised clustering",
    "A rule-based expert system"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's glossary describes reinforcement learning as an agent learning by interacting with an environment, guided by rewards or penalties through trial and error, to maximise total reward. Simulation (for example NVIDIA Isaac Lab) lets robots practise safely at huge scale before they touch the real world.",
   "whyWrong": {
    "0": "Supervised learning needs labelled examples of the right answer. Here no labels exist; the robot is scored on its own attempts.",
    "2": "Clustering groups unlabelled data by similarity. It does not learn actions from rewards.",
    "3": "An expert system follows hand-written rules and does not improve through trial and error."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA Glossary: What Is Reinforcement Learning?",
    "url": "https://www.nvidia.com/en-us/glossary/reinforcement-learning/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-008",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Generative AI is a subset of deep learning, not a separate field",
   "concept": "genai-within-dl",
   "stem": "A vendor slide shows four separate, non-overlapping boxes labelled AI, machine learning, deep learning and generative AI, as if generative AI were a fourth field next to the others. How should the relationship be described instead?",
   "options": [
    "Generative AI models such as LLMs are deep learning models: a subset of DL, ML and AI",
    "Generative AI is a separate branch of AI that does not rely on machine learning",
    "Generative AI sits inside machine learning but outside deep learning, as it avoids neural networks",
    "Deep learning is a subset of generative AI, since every neural network generates content"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's glossary describes LLMs as deep learning algorithms built mostly from transformer networks, and generative AI models as neural networks that learn patterns in data to create new content. The nesting is AI ⊃ machine learning ⊃ deep learning ⊃ generative AI.",
   "whyWrong": {
    "1": "Generative models learn patterns from data with neural networks, so they are machine learning by definition.",
    "2": "LLMs, diffusion models and GANs are all neural networks. Generative AI is built on deep learning.",
    "3": "Many deep learning models classify or detect rather than generate, such as image classifiers. Generative AI is the subset, not the superset."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA Glossary: What Are Large Language Models?",
    "url": "https://www.nvidia.com/en-us/glossary/large-language-models/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-009",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Reasoning models' extra inference compute is test-time scaling",
   "concept": "test-time-scaling",
   "stem": "A company switches its assistant to a reasoning model that works through many intermediate steps and checks several candidate answers before replying. Answers improve, but the inference cluster now needs far more GPUs for the same number of users. Which of NVIDIA's AI scaling laws explains this trade?",
   "options": [
    "Pretraining scaling: more data and parameters in the initial training run",
    "Post-training scaling: fine-tuning and reinforcement learning after pretraining",
    "Moore's law: transistor counts doubling roughly every two years",
    "Test-time scaling: spending more compute on each request at inference time"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA describes three scaling laws: pretraining scaling, post-training scaling and test-time scaling, also called long thinking. Reasoning models generate many more tokens per request while they reason, which is why NVIDIA says test-time scaling keeps GPUs essential long after training ends.",
   "whyWrong": {
    "0": "Pretraining scaling concerns the cost of building the base model. The extra demand here appears when the model answers users.",
    "1": "Post-training improves a model before deployment. The new GPU demand in this scenario comes from every live request.",
    "2": "Moore's law describes chip manufacturing trends, not how answers improve when a model spends more compute per query."
   },
   "lesson": "lessons/L04-1.html#trends",
   "source": {
    "label": "How Scaling Laws Drive Smarter, More Powerful AI (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/ai-scaling-laws/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-010",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "multi",
   "tests": "The ~1000x single-GPU inference gain came mainly from number formats, complex instructions and sparsity, not clock speed",
   "concept": "full-stack-acceleration-gains",
   "stem": "NVIDIA's chief scientist reported that single-GPU AI inference performance rose about 1,000x in a decade, far more than chip manufacturing improvements alone delivered. Which of these did he credit as contributors? Select all that apply.",
   "options": [
    "Simpler number formats, such as 8- and 16-bit math in place of 32-bit",
    "Raising GPU clock speeds by roughly 1,000x over the decade",
    "Structured sparsity that skips weights the model does not need",
    "Complex GPU instructions that get more work done per instruction",
    "Moving AI work back onto CPUs with larger caches"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "In NVIDIA's Hot Chips coverage, Bill Dally credited about 16x to simpler number representation, about 12.5x to complex instructions, about 2.5x to process technology (28 nm to 5 nm) and about 2x to structured sparsity: together roughly 1,000x. NVLink and networking then multiply single-GPU gains across whole systems. NVIDIA calls this trend Huang's law.",
   "whyWrong": {
    "1": "Clock speeds rose only modestly. The gains came from doing more useful work per instruction and per joule, not from faster clocks.",
    "4": "The figure is a GPU gain. CPUs were not the source of the improvement."
   },
   "lesson": "lessons/L04-1.html#moore",
   "source": {
    "label": "Heeding Huang's Law (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/huangs-law-dally-hot-chips/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-011",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Fraud rings are found with graph neural networks on linked transactions (NVIDIA fraud blueprint)",
   "concept": "fraud-detection-gnn",
   "stem": "A card issuer's fraud model scores each transaction on its own and keeps missing fraud rings, where many accounts, devices and merchants are linked. Which AI approach does NVIDIA's financial fraud detection blueprint use to catch these connected patterns?",
   "options": [
    "A larger set of hand-written rules from fraud analysts, one rule for each known fraud pattern",
    "A generative image model that creates synthetic card photos for training",
    "Graph neural networks that learn from links between accounts, devices and merchants, feeding an XGBoost model",
    "Speech recognition on call-centre recordings to find suspicious customers"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's AI Blueprint for financial fraud detection trains a graph neural network on a graph whose nodes are customers, accounts, merchants and devices, then feeds the GNN embeddings into XGBoost to score transactions. Looking at connections exposes rings that single-transaction models miss and cuts false positives. Inference runs on NVIDIA Dynamo-Triton.",
   "whyWrong": {
    "0": "Hand-written rules miss new and indirect patterns, which is exactly the gap described. The blueprint adds learned graph features instead.",
    "1": "Card images have nothing to do with linked transaction behaviour. This is a tabular and graph problem.",
    "3": "Speech AI can help other fraud workflows, but it does not analyse the links between transactions and devices."
   },
   "lesson": "lessons/L01-1.html#finance",
   "source": {
    "label": "NVIDIA AI Blueprint: Financial Fraud Detection",
    "url": "https://build.nvidia.com/nvidia/financial-fraud-detection"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-012",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Three computers: DGX trains, Omniverse/Cosmos simulates, Jetson/DRIVE AGX runs on the device",
   "concept": "three-computer-physical-ai",
   "stem": "NVIDIA builds robots and self-driving cars with a \"three-computer\" approach. Which pairings of computer and job are correct? Select all that apply.",
   "options": [
    "NVIDIA Jetson AGX Thor (robots) or DRIVE AGX (cars): run the models on the device",
    "NVIDIA Omniverse and Cosmos on RTX PRO Servers: simulate and generate synthetic data for testing",
    "NVIDIA BlueField DPU: run the robot's perception models in real time",
    "NVIDIA DGX systems: train the AI models",
    "NVIDIA Jetson AGX Thor: train the robot foundation models from scratch"
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explanation": "NVIDIA's three-computer solution uses DGX for training, Omniverse and Cosmos on RTX PRO Servers (NVIDIA also calls this class OVX) for simulation and synthetic data, and Jetson AGX Thor for on-robot inference. For vehicles, the in-car computer is DRIVE AGX.",
   "whyWrong": {
    "2": "BlueField DPUs offload data center networking, storage and security. They are not the robot's inference computer.",
    "4": "Jetson is the on-device runtime computer. Large models are trained on DGX-class systems in the data center."
   },
   "lesson": "lessons/L01-1.html#three",
   "source": {
    "label": "Physical AI Accelerated by Three NVIDIA Computers (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/three-computers-robotics/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-013",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Cosmos world foundation models generate physics-aware synthetic video for physical AI",
   "concept": "cosmos-world-models",
   "stem": "An autonomous-vehicle team has plenty of sunny daytime driving video but very little footage of rare, risky situations such as heavy snow at night. They want a model that can generate realistic, physics-aware video of such scenes to add to their training data. Which NVIDIA platform fits best?",
   "options": [
    "NVIDIA Cosmos world foundation models",
    "NVIDIA Riva speech and translation microservices",
    "NVIDIA BioNeMo",
    "NVIDIA NeMo Guardrails"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA Cosmos provides world foundation models that generate physics-aware video and world states for physical AI. Developers use them to produce large amounts of photoreal synthetic data, including rare long-tail scenarios, to train and test robots and autonomous vehicles, alongside Omniverse simulation.",
   "whyWrong": {
    "1": "Riva is for speech AI: recognition, translation and text-to-speech. It does not generate driving video.",
    "2": "BioNeMo serves drug discovery and biology, such as protein and molecule models.",
    "3": "NeMo Guardrails controls what an LLM application may say or do. It does not create training data."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Cosmos",
    "url": "https://www.nvidia.com/en-us/ai/cosmos/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-014",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Riva speech NIMs give self-hosted real-time multilingual ASR when audio must stay on site",
   "concept": "riva-speech-onprem",
   "stem": "A hospital wants live transcription of doctor-patient conversations in three languages. Audio must not leave the hospital's own data center, and the transcript must appear in real time. Which option is most appropriate?",
   "options": [
    "Send the audio to a public cloud transcription API that supports the three languages",
    "Self-host NVIDIA Riva speech recognition as speech NIMs on the hospital's GPUs",
    "Train a brand-new speech model from scratch with NeMo before deploying anything",
    "Deploy an LLM NIM and ask it to transcribe the audio recordings"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA Riva provides GPU-accelerated, customisable speech pipelines (ASR, translation and text-to-speech) that run on premises, in the cloud or at the edge, tuned for real-time streaming. NVIDIA's speech NIM microservices package these models as self-hosted containers, which keeps the audio local.",
   "whyWrong": {
    "0": "It may work technically, but it breaks the rule that patient audio must stay inside the hospital.",
    "2": "Training from scratch is slow and costly. Riva ships pretrained multilingual models that can be fine-tuned if needed.",
    "3": "A text LLM takes text, not audio. Speech-to-text needs an ASR model such as those Riva serves."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Speech NIM Microservices: Deployment",
    "url": "https://docs.nvidia.com/nim/speech/latest/deployment/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-015",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "hard",
   "type": "trap",
   "tests": "City camera video analytics is Metropolis, not Isaac, Omniverse or Clara",
   "concept": "metropolis-vision-ai",
   "stem": "A city wants to analyse feeds from 5,000 traffic cameras in real time to spot accidents and measure congestion, running inference partly on edge devices and partly in a data center. A consultant recommends NVIDIA Isaac because \"it's NVIDIA's platform for anything with cameras and sensors.\" Which NVIDIA platform is actually built for this?",
   "options": [
    "NVIDIA Isaac, because it processes camera and sensor data for robots",
    "NVIDIA Omniverse, because it can build a digital twin of the city",
    "NVIDIA Clara, because it is built to analyse images",
    "NVIDIA Metropolis, the vision AI and video analytics platform from edge to cloud"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA Metropolis is an edge-to-cloud platform for vision AI and intelligent video analytics, used for public safety, traffic management and smart spaces, with tools such as DeepStream and Metropolis microservices. Isaac (robots), Omniverse (simulation and digital twins) and Clara (healthcare) look similar because they also work with images or sensors.",
   "whyWrong": {
    "0": "Isaac is for building and simulating robots. Fixed city cameras analysing video streams are Metropolis's job; 'it uses cameras' is the trap.",
    "1": "Omniverse can host a city digital twin, but the live camera analytics are built with Metropolis.",
    "2": "Clara targets healthcare and life sciences, such as medical imaging and genomics, not traffic video."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA: Build Smart Cities With AI",
    "url": "https://www.nvidia.com/en-us/industries/smart-cities-and-spaces/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-016",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "NeMo Evaluator runs benchmarks and LLM-as-a-judge checks before deployment",
   "concept": "nemo-evaluator",
   "stem": "A team has fine-tuned an LLM for customer support. Before replacing the production model, they want automated checks: standard academic benchmarks plus a second LLM that grades answers against their own rubric. Which NVIDIA tool covers this step?",
   "options": [
    "NVIDIA NeMo Curator for data curation",
    "NVIDIA TensorRT",
    "NVIDIA NeMo Evaluator",
    "NVIDIA DCGM"
   ],
   "answer": [
    2
   ],
   "explanation": "NeMo Evaluator is a microservice for evaluating LLMs, RAG pipelines and agents. It runs academic benchmarks, custom metrics and LLM-as-a-judge scoring, and NVIDIA positions it for pre-deployment checks and regression testing, between customisation and deployment in the life cycle. Newer NVIDIA docs group it under the NeMo platform.",
   "whyWrong": {
    "0": "Curator cleans and filters data before training. It does not score a finished model.",
    "1": "TensorRT makes inference faster. It does not judge answer quality.",
    "3": "DCGM monitors GPU health and telemetry, not model accuracy."
   },
   "lesson": "lessons/L03-1.html#workflow",
   "source": {
    "label": "NVIDIA NeMo Microservices: Evaluation Concepts",
    "url": "https://docs.nvidia.com/nemo/microservices/latest/about/core-concepts/evaluation.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-017",
   "domain": "EAK",
   "objective": "EAK-7",
   "secondary": [
    "EAK-8"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "cuml.accel GPU-accelerates scikit-learn and UMAP with zero code changes",
   "concept": "cuml-accel",
   "stem": "A data science team's scikit-learn random forest and UMAP steps now take hours on CPUs as data grows. They want GPU speed but have no time to rewrite the pipeline and must keep the scikit-learn APIs. What is the best approach?",
   "options": [
    "Rewrite the models as custom CUDA C++ kernels for maximum speed",
    "Replace the models with a deep neural network so they can use Tensor Cores",
    "Load cudf.pandas, since it speeds up scikit-learn estimators automatically",
    "Run the same code under cuML's accelerator mode, cuml.accel"
   ],
   "answer": [
    3
   ],
   "explanation": "cuML is a CUDA-X data science library. Its cuml.accel mode intercepts scikit-learn, UMAP and HDBSCAN estimators with no code changes, runs supported ones on the GPU and falls back to the CPU for the rest. NVIDIA reports large speedups, especially for UMAP and HDBSCAN.",
   "whyWrong": {
    "0": "Custom kernels could be fast, but they mean a full rewrite, which the team cannot afford.",
    "1": "Changing the model type changes the results and is a project in itself; the classical models can be accelerated as they are.",
    "2": "cudf.pandas accelerates pandas dataframe operations. Scikit-learn estimators need cuml.accel; the two can run together."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "NVIDIA cuML: GPU-Accelerated Machine Learning",
    "url": "https://developer.nvidia.com/topics/ai/data-science/cuda-x-data-science-libraries/cuml"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-018",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "medium",
   "type": "compare",
   "tests": "A GPU runs threads in 32-thread warps on SMs and hides memory delays by switching warps",
   "concept": "gpu-sm-warps",
   "stem": "When comparing how a CPU and an NVIDIA GPU execute work, which statement correctly describes how the GPU handles its threads?",
   "options": [
    "Threads run in groups of 32 (warps) on streaming multiprocessors, which hide memory delays by switching among many warps",
    "Each thread gets its own powerful core and large cache, as on a CPU, so the GPU never switches threads",
    "Threads run one at a time on the fastest core while the remaining cores wait for it to finish",
    "The CPU schedules every individual GPU thread over PCIe while the kernel runs"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's CUDA Programming Guide explains that threads in a block are grouped into warps of 32 that execute in SIMT (single instruction, multiple threads) fashion on the GPU's streaming multiprocessors. Each SM holds many warps at once, so when one waits on memory another runs. This throughput design contrasts with a CPU's few latency-optimised cores.",
   "whyWrong": {
    "1": "That is closer to a CPU core. A GPU keeps many warps in flight on each SM and switches between them instead.",
    "2": "That would be serial execution. GPU throughput comes from running thousands of threads in parallel.",
    "3": "The CPU launches a kernel; the GPU's own hardware schedulers on each SM handle the threads."
   },
   "lesson": "lessons/L04-1.html#architecture",
   "source": {
    "label": "NVIDIA CUDA Programming Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-programming-guide/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-019",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Memory capacity (GB) is not bandwidth (TB/s); HBM bandwidth drives LLM decode speed",
   "concept": "hbm-bandwidth-vs-capacity",
   "stem": "LLM token generation is limited mainly by how fast model weights can be read from memory. A buyer argues that a CPU server with 2 TB of DDR5 must beat a GPU with 180 GB of HBM3e for this job \"because it has over ten times more memory.\" What is wrong with the argument?",
   "options": [
    "Nothing: capacity is the only memory figure that affects LLM generation speed",
    "It mixes capacity (GB) with bandwidth (TB/s); HBM3e on a B200 reaches about 8 TB/s",
    "DDR5 is actually faster than HBM; the GPU wins this job only because it has more cores",
    "HBM stores data on flash chips, so it is slower than DDR5 but holds more"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA lists each B200 GPU with 180 GB of HBM3e at up to 8 TB/s, while even NVIDIA's Grace CPU tops out around 0.5 TB/s with LPDDR5X. LLM decode is memory-bandwidth bound, so the GPU generates tokens far faster. Watch the units: GB is capacity, GB/s or TB/s is bandwidth.",
   "whyWrong": {
    "0": "Capacity decides whether a model fits; bandwidth decides how fast tokens are generated once it fits.",
    "2": "It is the other way round for bandwidth: HBM stacks sit beside the GPU and deliver far more bandwidth than DDR channels.",
    "3": "HBM is stacked DRAM placed next to the GPU, not flash. It is smaller in capacity but much higher in bandwidth."
   },
   "lesson": "lessons/L07-2.html#blackwell",
   "source": {
    "label": "NVIDIA HGX AI Factory Reference Architecture: Components",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-020",
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "FP8 training needs Hopper or newer (Transformer Engine); A100 has no FP8",
   "concept": "fp8-transformer-engine",
   "stem": "A team plans to shorten training of a transformer model by training in FP8 precision. Their current cluster uses A100 GPUs. What hardware requirement does this plan create?",
   "options": [
    "No change: the A100's Tensor Cores already run FP8 through the Transformer Engine",
    "More CPU cores per node, because the host CPU converts the numbers to FP8",
    "A faster storage tier, because FP8 checkpoints are larger than FP16 ones",
    "GPUs with FP8 Tensor Cores and a Transformer Engine: Hopper (H100) or newer"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA introduced fourth-generation Tensor Cores with FP8 and the Transformer Engine in the Hopper H100. The Transformer Engine mixes FP8 and 16-bit formats to speed up transformer training while preserving accuracy, and Blackwell extends this with formats such as MXFP8 and FP4. An A100-only cluster cannot train in FP8.",
   "whyWrong": {
    "0": "A100 (Ampere) has no FP8 Tensor Cores. FP8 and the Transformer Engine arrived with Hopper.",
    "1": "FP8 math runs on the GPU's Tensor Cores. The host CPU does not do this work.",
    "2": "FP8 values are half the size of FP16, so storage is not the new requirement."
   },
   "lesson": "lessons/L07-2.html#hopper",
   "source": {
    "label": "NVIDIA Hopper Architecture In-Depth (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-021",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "DGX Spark is the right-size desk system for prototyping and fine-tuning up to ~70B parameters",
   "concept": "dgx-spark-prototyping",
   "stem": "A two-person research group wants to prototype agents and fine-tune open models of up to about 70 billion parameters at their desks, then move successful work to the company's data center cluster. Budget and power are limited. Which option fits best?",
   "options": [
    "A DGX B200 placed under a desk in the research lab",
    "A GB200 NVL72 rack, so that the prototypes match production scale from the first day",
    "NVIDIA DGX Spark, a desktop Grace Blackwell system with 128 GB of unified memory",
    "An ordinary laptop CPU, since fine-tuning large models does not need a GPU"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA positions DGX Spark (GB10 Grace Blackwell superchip, up to 128 GB of unified memory, about 1 petaFLOP of FP4) for local work: inference on models up to about 200B parameters and fine-tuning up to about 70B. It runs the same NVIDIA AI software as the data center, so projects move up to DGX or cloud systems without rework.",
   "whyWrong": {
    "0": "A DGX B200 draws about 14.3 kW and weighs over 130 kg; it needs a data center rack, power circuits and cooling.",
    "1": "An NVL72 is a liquid-cooled, rack-scale data center system, far beyond a desk-side prototyping budget.",
    "3": "Fine-tuning tens of billions of parameters on a laptop CPU would be impractically slow or would not fit in memory."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA DGX Spark",
    "url": "https://www.nvidia.com/en-us/products/workstations/dgx-spark/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-022",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "compare",
   "tests": "When the model does not fit on one GPU, use model (tensor or pipeline) parallelism",
   "concept": "model-parallelism",
   "stem": "A team must train a model whose weights, gradients and optimizer state are too large for one GPU's memory. Which way of spreading the work across GPUs addresses that specific problem?",
   "options": [
    "Model parallelism, such as tensor or pipeline parallelism, which splits the model's layers or tensors across GPUs",
    "Data parallelism alone, giving every GPU a full copy of the model and its own slice of the data",
    "A larger batch size, so each GPU processes more samples in every training step",
    "More training epochs on a single GPU until the model converges"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA explains that model parallelism techniques, including tensor, pipeline and sequence parallelism, distribute a model's weights and activations across GPUs to cut memory per device. The split layers exchange data constantly, which is why tensor parallelism usually stays inside one NVLink domain, with data parallelism layered on top for more throughput.",
   "whyWrong": {
    "1": "Plain data parallelism still needs the whole model on each GPU, so it cannot help when the model does not fit.",
    "2": "A bigger batch adds activation memory, which makes the fit problem worse.",
    "3": "More epochs do not change how much memory one copy of the model needs."
   },
   "lesson": "lessons/L07-3.html#tiers",
   "source": {
    "label": "Mastering LLM Techniques: Inference Optimization (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-023",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "A small enterprise DGX cluster fits DGX BasePOD; leadership scale fits DGX SuperPOD",
   "concept": "basepod-vs-superpod",
   "stem": "An enterprise is starting with four DGX B200 systems for fine-tuning and wants a validated NVIDIA design covering compute, storage and management networking, with room to add a few more systems later. Which reference architecture fits best?",
   "options": [
    "NVIDIA DGX SuperPOD",
    "NVIDIA DGX BasePOD",
    "A GB200 NVL72 rack-scale system",
    "No reference architecture: connect the four systems to the office LAN"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA DGX BasePOD is the reference architecture for enterprise AI with a modest number of DGX systems (the course shows up to eight nodes), covering compute, networking, storage and software. NVIDIA's FAQ says DGX SuperPOD scales from 31 to 1,023 DGX nodes using repeatable scalable units.",
   "whyWrong": {
    "0": "SuperPOD is NVIDIA's leadership-scale design, built from scalable units and scaling from 31 to over 1,000 DGX nodes with white-glove deployment. It is oversized for four systems.",
    "2": "That is a different, liquid-cooled rack system, not a reference design for four existing DGX B200s.",
    "3": "An office LAN lacks the RDMA compute fabric and separate storage and management networks that DGX clusters need."
   },
   "lesson": "lessons/L11-1.html#basepod-stack",
   "source": {
    "label": "NVIDIA DGX BasePOD Reference Architecture: Core Components",
    "url": "https://docs.nvidia.com/dgx-basepod/reference-architecture-infrastructure-foundation-enterprise-ai/latest/core-components.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-024",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Liquid cooling allows denser racks, warm-water chiller-less operation, and lower energy and water use",
   "concept": "liquid-cooling-benefits",
   "stem": "A data center team is choosing between expanding chilled-air cooling and adopting direct-to-chip liquid cooling for new Blackwell racks. Which statements about direct liquid cooling does NVIDIA support? Select all that apply.",
   "options": [
    "It needs supply water colder than 10 °C, so chillers must work harder",
    "Warm-water loops (about 45 °C supply) can reduce or remove the need for chillers in suitable climates",
    "It can cut cooling energy and water use compared with traditional air-cooled designs",
    "It works with any existing air-cooled server with no hardware changes",
    "Liquid captures heat far more efficiently than air, so racks can be much denser"
   ],
   "answer": [
    1,
    2,
    4
   ],
   "explanation": "NVIDIA states that liquid captures heat far more efficiently than air and that, with a 45 °C supply temperature, data centers can cool the water with ambient air. NVIDIA reports its liquid-cooled GB200 NVL72 systems deliver up to 25x more energy efficiency and over 300x more water efficiency than traditional air-cooled architectures.",
   "whyWrong": {
    "0": "The reverse: NVIDIA's designs use warm coolant, which is what makes chiller-less operation possible.",
    "3": "Direct-to-chip cooling needs cold plates on the processors plus manifolds and coolant distribution; it is designed into the systems."
   },
   "lesson": "lessons/L10-1.html#liquid",
   "source": {
    "label": "NVIDIA Blackwell Platform Boosts Water Efficiency by Over 300x (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/blackwell-platform-water-efficiency-liquid-cooling-data-centers-ai-factories/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-025",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "medium",
   "type": "trap",
   "tests": "Rack power is kW (a rate), not kWh (energy); size feeds and cooling in kW",
   "concept": "kw-vs-kwh",
   "stem": "A facilities planner reads that each new AI rack is \"about 120 kW\" and writes in the plan: \"each rack uses 120 kWh, so a 10-rack row needs a 1,200 kWh power feed.\" What is the error?",
   "options": [
    "There is no error; kW and kWh are the same unit written two ways",
    "kW is power (a rate) that sizes circuits and cooling; kWh is energy over time. The feed must carry about 1,200 kW",
    "Racks are rated in megawatt-hours, so the planner should multiply by 1,000",
    "Power feeds are sized in kWh per rack, while cooling is sized in kW"
   ],
   "answer": [
    1
   ],
   "explanation": "Power (kW) is how fast energy is drawn; energy (kWh) is power multiplied by time. Electrical distribution and cooling must handle the peak rate, so ten 120 kW racks need about 1.2 MW of capacity before redundancy. NVIDIA notes racks have moved from tens of kilowatts toward a megawatt each, which is why it is moving to 800 VDC power distribution.",
   "whyWrong": {
    "0": "They differ by time. A 120 kW rack running for 24 hours uses about 2,880 kWh of energy.",
    "2": "Rack ratings are power (kW, heading toward MW), not energy. Multiplying by 1,000 adds a second mistake.",
    "3": "Both electrical feeds and cooling capacity are sized as rates (kW). kWh describes energy use and cost."
   },
   "lesson": "lessons/L10-1.html#heat",
   "source": {
    "label": "Building the 800 VDC Ecosystem for Efficient, Scalable AI Factories (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-026",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Large, growing on-prem datasets favour computing near the data (data gravity)",
   "concept": "data-gravity",
   "stem": "A manufacturer keeps 3 PB of sensor and image data in its own data center, adds about 50 TB a week and retrains its models every few days. A proposal moves all training to cloud GPUs to \"avoid hardware costs.\" Which concern should weigh most?",
   "options": [
    "Data gravity: repeatedly moving petabytes to the cloud costs time and money, so computing near the data may be cheaper",
    "Cloud GPUs are always slower than the same GPU models running on premises",
    "Cloud platforms cannot run containers pulled from the NGC catalog",
    "Cloud providers do not allow any training job to run longer than one day"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA notes that data gravity costs escalate as datasets grow, with more time and money spent pushing data from where it is created to where compute sits, and advises training where the data lands. With petabytes on site and frequent retraining, on-premises or hybrid placement near the data often wins; data that already lives in the cloud points the other way.",
   "whyWrong": {
    "1": "Cloud instances can use the same GPU models. Raw GPU speed is not the deciding issue here.",
    "2": "NGC containers run across clouds, data centers and workstations.",
    "3": "Clouds run long training jobs routinely; there is no such general limit."
   },
   "lesson": "lessons/L12-4.html#choose",
   "source": {
    "label": "How to Avoid Speed Bumps and Stay in the AI Fast Lane with Hybrid Cloud Infrastructure (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/2020/11/30/dgx-hybrid-cloud-infrastructure-google-anthos"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-027",
   "domain": "INF",
   "objective": "INF-4",
   "secondary": [
    "EAK-6"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "DGX Cloud is NVIDIA's managed AI training platform on cloud providers, with NVIDIA experts",
   "concept": "dgx-cloud",
   "stem": "A startup needs a large multi-node training cluster for six months. It has no data center and few infrastructure staff, prefers to stay with its current cloud provider, and wants NVIDIA-optimised software plus direct access to NVIDIA experts. Which offering matches?",
   "options": [
    "NVIDIA DGX-Ready Colocation, hosting purchased DGX systems in a partner facility",
    "NVIDIA Base Command Manager installed on the engineers' laptops",
    "NVIDIA DGX Cloud, a fully managed AI platform on leading clouds",
    "One NVIDIA DGX Spark on each engineer's desk"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA describes DGX Cloud on CSPs as a turnkey, full-stack AI platform co-engineered with leading cloud providers, including accelerated clusters, orchestration software and access to NVIDIA AI experts on flexible terms. NVIDIA also offers DGX Cloud Lepton, a marketplace that connects developers to GPU capacity across cloud partners.",
   "whyWrong": {
    "0": "Colocation still means buying and owning the systems, which the startup wants to avoid.",
    "1": "BCM is software for managing clusters you already run; it does not supply GPUs.",
    "3": "DGX Spark is a desk-side development system, not a large multi-node training cluster."
   },
   "lesson": "lessons/L12-6.html#dgx-cloud",
   "source": {
    "label": "NVIDIA DGX Cloud on CSPs",
    "url": "https://www.nvidia.com/en-gb/data-center/dgx-cloud-on-csps/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-028",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "multi",
   "tests": "DGX B200: 8 Blackwell GPUs + NVSwitch, 8 ConnectX-7, 2 BlueField-3, Intel Xeon CPUs, air-cooled",
   "concept": "dgx-b200-anatomy",
   "stem": "Which components are part of a single NVIDIA DGX B200 system? Select all that apply.",
   "options": [
    "Eight single-port ConnectX-7 adapters for the compute fabric, at up to 400 Gb/s each",
    "A liquid-cooling manifold that every GPU tray requires",
    "Two BlueField-3 DPUs for storage and management connectivity",
    "Two Grace CPUs joined to the GPUs by NVLink-C2C",
    "Eight Blackwell GPUs linked by fifth-generation NVLink through NVSwitch chips"
   ],
   "answer": [
    0,
    2,
    4
   ],
   "explanation": "NVIDIA's DGX B200 user guide lists eight B200 GPUs (1,440 GB in total), two fifth-generation NVSwitch chips, two Intel Xeon 8570 CPUs, eight single-port ConnectX-7 cards for the cluster network and two dual-port BlueField-3 DPUs for storage and in-band networks, in an air-cooled system that draws about 14.3 kW.",
   "whyWrong": {
    "1": "DGX B200 is an air-cooled 10U system; liquid cooling belongs to the GB200 and GB300 rack systems.",
    "3": "DGX B200 uses two Intel Xeon Platinum 8570 CPUs. Grace CPUs appear in Grace Blackwell systems such as DGX GB200."
   },
   "lesson": "lessons/L11-1.html#dgx",
   "source": {
    "label": "NVIDIA DGX B200 User Guide: Introduction",
    "url": "https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-029",
   "domain": "INF",
   "objective": "INF-5",
   "secondary": [
    "INF-1"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Tier storage: cold data in object storage, the hot training set on a high-performance file system",
   "concept": "storage-tiering-object",
   "stem": "A company keeps raw video, old checkpoints and logs (several petabytes, rarely read) alongside the dataset its GPUs are actively training on (about 200 TB, read every epoch). Where should each live?",
   "options": [
    "Everything on the high-performance parallel file system, so all data is equally fast",
    "Everything in object storage, read directly every epoch with no faster tier",
    "Everything on each GPU node's local NVMe drives, copied to every node",
    "Archives in lower-cost, highly scalable object storage; the active training set on a fast shared file system near the GPUs"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA notes that object storage has long been the lower-cost choice for archives, backups and data lakes, while training needs high-throughput file access close to the GPUs. Tiering keeps cost down without starving the GPUs. NVIDIA is also adding RDMA for S3-compatible storage to make object storage faster for AI.",
   "whyWrong": {
    "0": "Keeping petabytes of rarely read data on the most expensive tier wastes money without speeding up training.",
    "1": "Plain object storage is cost-efficient at scale, but without a faster tier or acceleration the GPUs can starve for data.",
    "2": "Local NVMe is a cache. Copying petabytes to every node is impossible and leaves no shared copy."
   },
   "lesson": "lessons/L09-1.html#hierarchy",
   "source": {
    "label": "Unlocking Accelerated AI Storage Performance With RDMA for S3-Compatible Storage (NVIDIA blog)",
    "url": "https://blogs.nvidia.com/blog/s3-compatible-ai-storage/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-030",
   "domain": "INF",
   "objective": "INF-6",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "DGX B200 racks need high-capacity three-phase circuits sized for peak demand (~28.6 kW for two systems)",
   "concept": "rack-power-circuits",
   "stem": "A site plans to put two DGX B200 systems (about 14.3 kW maximum each) in each rack of an existing room whose racks are fed by single 16 A, 230 V circuits. What facility work is needed first?",
   "options": [
    "None: the systems throttle down to fit whatever circuit they are plugged into",
    "Add more UPS batteries; circuit size does not matter if backup time is long enough",
    "Provision high-capacity three-phase circuits and rack PDUs sized for the rack's peak demand of about 28.6 kW",
    "Swap the systems' power supplies for single-phase units rated at 16 A"
   ],
   "answer": [
    2
   ],
   "explanation": "A 16 A, 230 V circuit carries about 3.7 kW, far below one DGX B200 at 14.3 kW, let alone two. NVIDIA's DGX B200 data center best practices give rack power profiles for two systems per rack (about 28.6 kW) fed by three-phase circuits such as 2 × 415 V 60 A or 2 × 380 V 32 A, with each circuit rated for its share of peak demand after breaker derating.",
   "whyWrong": {
    "0": "Power capping exists, but undersized circuits risk tripping and would leave the systems far below their rating. Circuits must be sized for peak demand.",
    "1": "Battery runtime does not raise the current a circuit can deliver. The feeds themselves are too small.",
    "3": "The systems' power supplies are fixed by design; the facility has to bring enough power to them."
   },
   "lesson": "lessons/L10-1.html#power",
   "source": {
    "label": "Data Center Best Practices with DGX B200 (NVIDIA)",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-031",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "trap",
   "tests": "Missing blanking panels let hot exhaust recirculate into the cold aisle",
   "concept": "blanking-panels",
   "stem": "To \"help airflow,\" a technician removes the blanking panels from the empty rack units above two DGX systems in a contained cold-aisle row. What is the likely effect?",
   "options": [
    "Cooling improves, because the open slots let more cold air reach the systems",
    "Nothing changes, because blanking panels are only cosmetic covers",
    "The systems switch over to liquid cooling automatically to compensate",
    "Hot exhaust air recirculates through the gaps into the cold aisle"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's DGX SuperPOD data center design guide says every unused rack unit must be covered with a blanking panel to prevent exhaust air recirculation, and cable openings should be fitted with brush grommets. Aisle containment only works when every path between the hot and cold aisles is blocked.",
   "whyWrong": {
    "0": "Open slots give air a short path from the hot side to the cold side, which defeats the containment.",
    "1": "NVIDIA's data center design guide treats blanking panels as necessary for airflow, not decoration.",
    "2": "Air-cooled DGX systems have no such fallback; they slow down or raise alarms when inlet air gets too hot."
   },
   "lesson": "lessons/L10-1.html#air-flow",
   "source": {
    "label": "NVIDIA DGX SuperPOD Data Center Design: Cooling and Airflow Optimization",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/cooling.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-032",
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Single-GPU inference replicas need a strong north-south network; an east-west fabric is optional",
   "concept": "inference-compute-fabric-optional",
   "stem": "A company is building an inference-only cluster. Every model it serves fits on a single GPU, and it scales by adding independent replicas behind a load balancer. Budget is tight. Which network plan is most appropriate?",
   "options": [
    "A full non-blocking InfiniBand compute fabric, because every AI cluster needs one",
    "Invest in the north-south (converged) network for requests, storage and model loading; a separate east-west RDMA fabric is optional",
    "No fast network at all, because inference traffic is too small to matter",
    "NVLink Switch trays between racks so the replicas can share GPU memory"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's HGX AI Factory reference architecture states that the compute (east-west) network is not necessarily required for inference, because most pretrained models fit on a single GPU. Requests, storage I/O and model loading travel north-south, which NVIDIA recommends building well. Add an east-west fabric when a model spans nodes or serving is disaggregated.",
   "whyWrong": {
    "0": "'Every' is the trap. NVIDIA's enterprise reference architectures note that the compute network is not necessarily required for inference when models fit on one GPU.",
    "2": "User requests, storage and model loading still flow north-south, and a slow path there hurts latency.",
    "3": "Independent replicas do not share memory. Rack-to-rack NVLink is a scale-up design for single, very large models."
   },
   "lesson": "lessons/L08-3.html#three-nets",
   "source": {
    "label": "NVIDIA HGX AI Factory Reference Architecture: Networking Physical Topologies",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/networking-physical-topologies.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-033",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "medium",
   "type": "compare",
   "tests": "AI training traffic is a few large synchronized flows; enterprise traffic is many small independent flows",
   "concept": "ai-traffic-profile",
   "stem": "How does distributed training traffic differ from the traffic a traditional enterprise data center network was designed for?",
   "options": [
    "Training sends a few huge, synchronized bursts between GPUs, and one slow path delays them all; enterprise traffic is many small independent flows",
    "Training traffic is many tiny web requests, so it suits the same network design",
    "Training traffic flows mostly north-south, from users into the cluster",
    "Training traffic tolerates drops and delay, since each step retries at no cost"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA explains that traditional Ethernet struggles with AI because synchronized bursts of very large flows collide, lossy behaviour causes drops, and slow congestion control cannot react in time; the slowest flow sets the step time for every GPU. That is why AI fabrics add RDMA, lossless operation, adaptive routing and fast congestion control.",
   "whyWrong": {
    "1": "That describes typical enterprise and web traffic, not GPU collective operations.",
    "2": "Gradient exchange is server-to-server, east-west traffic inside the cluster.",
    "3": "Drops and delays stall the whole synchronous step, so the fabric needs to be lossless and predictable."
   },
   "lesson": "lessons/L08-1.html#requirements",
   "source": {
    "label": "Giga-Scale AI and the Ethernet Evolution (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/giga-scale-ai-ethernet-evolution-spectrum-x-ethernet-rewrites-rules/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-034",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "compare",
   "tests": "PFC is a per-priority hop-by-hop pause; ECN marks packets so the sender slows down",
   "concept": "pfc-vs-ecn",
   "stem": "On an Ethernet fabric configured for lossless RoCE, which statement correctly contrasts Priority Flow Control (PFC) and Explicit Congestion Notification (ECN)?",
   "options": [
    "PFC encrypts the RDMA packets while ECN compresses them to save bandwidth",
    "PFC pauses one traffic priority hop by hop when a buffer fills; ECN marks packets so the sender is told to slow down",
    "PFC and ECN only exist on InfiniBand, so Ethernet switches cannot run them",
    "ECN pauses the link hop by hop, while PFC sends a congestion notice back to the source"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's Cumulus Linux documentation states that RoCE relies on ECN and PFC. PFC gives lossless behaviour by pausing a specific priority (the RoCE traffic class) on a link, hop by hop. With RoCEv2, ECN marks congestion and the receiver sends a congestion notification packet back to the source, which then slows down. Together they keep queues short without drops.",
   "whyWrong": {
    "0": "Neither feature encrypts or compresses traffic. Both deal with congestion.",
    "2": "They are Ethernet mechanisms. InfiniBand relies on its own credit-based link-level flow control.",
    "3": "This swaps the two roles."
   },
   "lesson": "lessons/L08-2.html#roce",
   "source": {
    "label": "NVIDIA Cumulus Linux: RDMA over Converged Ethernet (RoCE)",
    "url": "https://docs.nvidia.com/networking-ethernet-software/cumulus-linux-59/Layer-1-and-Switch-Ports/Quality-of-Service/RDMA-over-Converged-Ethernet-RoCE/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-035",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "trap",
   "tests": "InfiniBand is natively lossless through credit-based flow control; PFC is an Ethernet mechanism",
   "concept": "ib-credit-flow-control",
   "stem": "An engineer moving from Ethernet to InfiniBand plans to configure PFC on every InfiniBand switch \"so the fabric stops dropping packets under load.\" What is the flaw in this plan?",
   "options": [
    "InfiniBand drops even more packets than Ethernet, so PFC alone will not be enough",
    "InfiniBand cannot carry RDMA, so lossless behaviour does not matter on it",
    "InfiniBand is lossless by design: with credit-based link-level flow control, a sender transmits only when the receiver has buffer space",
    "InfiniBand's losslessness comes from the subnet manager resending any dropped packets"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's InfiniBand material explains that the link layer uses credit-based flow control: each receiver advertises how much buffer space it has, and the sender never sends beyond that credit, so packets are not dropped in normal operation. PFC and ECN are the Ethernet tools for approaching this behaviour for RoCE.",
   "whyWrong": {
    "0": "InfiniBand does not drop packets in normal operation; that is one of its core design features.",
    "1": "RDMA is native to InfiniBand. RoCE was created to bring that capability to Ethernet.",
    "3": "The subnet manager discovers topology and computes routes. It does not retransmit data."
   },
   "lesson": "lessons/L08-2.html#infiniband",
   "source": {
    "label": "Introduction to InfiniBand for End Users (NVIDIA Networking)",
    "url": "https://network.nvidia.com/sites/default/files/related-docs/whitepapers/Intro_to_IB_for_End_Users.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-036",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "NVLink Fusion lets custom CPUs and accelerators join NVIDIA's NVLink scale-up fabric",
   "concept": "nvlink-fusion",
   "stem": "A hyperscaler has designed its own AI accelerator chip but wants to place it in NVIDIA's rack-scale architecture and connect it through NVIDIA's NVLink scale-up fabric. Which NVIDIA offering is designed for this?",
   "options": [
    "NVIDIA NVLink Fusion",
    "NVIDIA Spectrum-XGS Ethernet",
    "NVIDIA ConnectX-8 SuperNIC",
    "NVIDIA GPUDirect Storage"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA describes NVLink Fusion as the interconnect technology and IP that lets hyperscalers and AI-native companies bring custom XPUs and CPUs into NVIDIA's AI infrastructure, using NVLink scale-up, the MGX rack architecture and NVIDIA networking. AWS, for example, announced NVLink Fusion integration for Trainium4.",
   "whyWrong": {
    "1": "Spectrum-XGS links distant data centers over Ethernet (scale-across); it does not bring custom chips into an NVLink domain.",
    "2": "A SuperNIC connects servers to the scale-out network; it does not join third-party chips to NVLink.",
    "3": "GPUDirect Storage opens a direct path between storage and GPU memory; it has nothing to do with custom accelerators."
   },
   "lesson": "lessons/L07-3.html#nvlink",
   "source": {
    "label": "NVIDIA NVLink Fusion",
    "url": "https://www.nvidia.com/en-us/data-center/nvlink-fusion/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-037",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Spectrum-X is end-to-end: Spectrum-X switches plus NVIDIA SuperNICs working together",
   "concept": "spectrum-x-components",
   "stem": "A team buys NVIDIA Spectrum-4 switches but plans to keep its existing generic Ethernet NICs, expecting the full Spectrum-X results. Which statements about the Spectrum-X platform are correct? Select all that apply.",
   "options": [
    "Any 400 GbE NIC gives identical Spectrum-X results, because all the intelligence is in the switch",
    "Spectrum-X is an end-to-end platform that pairs Spectrum-X switches with NVIDIA SuperNICs such as BlueField-3 or ConnectX-8",
    "The switches and SuperNICs cooperate on congestion control and load balancing, so generic NICs miss some of the gains",
    "Spectrum-X is a software licence that turns any vendor's Ethernet switch into an AI fabric",
    "Spectrum-X runs InfiniBand inside the switch and only looks like Ethernet at the edge"
   ],
   "answer": [
    1,
    2
   ],
   "explanation": "NVIDIA describes Spectrum-X as an end-to-end, AI-optimised Ethernet platform built on the tight coupling of Spectrum-X switches and Spectrum-X SuperNICs. Adaptive routing and telemetry-based congestion control work across both ends, which is why the full results assume NVIDIA SuperNICs in the servers.",
   "whyWrong": {
    "0": "Features such as telemetry-based congestion control and packet handling after adaptive routing depend on the SuperNIC end as well.",
    "3": "Spectrum-X is built on NVIDIA's Spectrum switch silicon and SuperNICs, not a licence for third-party switches.",
    "4": "Spectrum-X is Ethernet throughout. NVIDIA's InfiniBand family is Quantum."
   },
   "lesson": "lessons/L08-3.html#spectrum-x",
   "source": {
    "label": "NVIDIA Spectrum-X Ethernet Networking Platform",
    "url": "https://www.nvidia.com/en-us/networking/spectrumx/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-038",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "medium",
   "type": "trap",
   "tests": "DOCA, not CUDA, is the SDK for programming BlueField DPUs",
   "concept": "doca-sdk",
   "stem": "A security vendor wants to write a firewall that runs on BlueField DPU Arm cores and uses the DPU's hardware accelerators. A teammate says, \"Use CUDA; it's NVIDIA's SDK for all of its chips.\" Which SDK should they actually use?",
   "options": [
    "CUDA, because BlueField DPUs run CUDA kernels on their Arm cores",
    "NCCL, because a firewall is a kind of collective communication",
    "TensorRT, because it optimises code for NVIDIA accelerators",
    "NVIDIA DOCA, the SDK for BlueField DPUs and SuperNICs"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA DOCA provides the SDK, libraries, drivers and runtime for building services that offload, accelerate and isolate infrastructure work on BlueField DPUs and SuperNICs. A handy pairing for the exam: DOCA is to the DPU what CUDA is to the GPU.",
   "whyWrong": {
    "0": "CUDA programs GPUs. BlueField's Arm cores and network accelerators are programmed with DOCA.",
    "1": "NCCL handles GPU collectives such as all-reduce; it has nothing to do with filtering packets.",
    "2": "TensorRT optimises trained neural networks for GPU inference, not DPU network services."
   },
   "lesson": "lessons/L07-4.html#doca",
   "source": {
    "label": "NVIDIA DOCA Software Framework",
    "url": "https://developer.nvidia.com/networking/doca"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-039",
   "domain": "INF",
   "objective": "INF-10",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "DPUs free host CPU cores consumed by networking, storage and security overhead",
   "concept": "dpu-reclaim-cpu-cores",
   "stem": "A cloud provider finds that on each virtualisation host a large share of x86 cores is busy with virtual switching, storage protocol handling and encryption instead of running tenant VMs. It wants to sell those cores to tenants without losing those services. What should it add?",
   "options": [
    "More x86 cores per host so the infrastructure services have room to grow",
    "BlueField DPUs that run those infrastructure services in hardware, freeing the host cores for tenant workloads",
    "Extra GPUs to run the virtual switch and the encryption",
    "Faster SSDs in every host so storage handling needs less CPU time"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA explains that BlueField DPUs offload, accelerate and isolate infrastructure tasks such as software-defined networking, NVMe-oF storage and encryption, freeing server CPU cores to run applications. NVIDIA has said one BlueField-3 can deliver the data center services of up to 300 CPU cores.",
   "whyWrong": {
    "0": "That buys more CPUs to carry the same overhead; it does not free the existing cores for tenants.",
    "2": "GPUs accelerate AI and parallel math. Offloading networking and storage infrastructure is the DPU's role.",
    "3": "Faster drives move more I/O, which can raise the CPU load for protocol handling rather than remove it."
   },
   "lesson": "lessons/L07-4.html#infra-chip",
   "source": {
    "label": "Offloading and Isolating Data Center Workloads with NVIDIA BlueField DPU (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/offloading-and-isolating-data-center-workloads-with-bluefield-dpu/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-040",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "BCM provisions nodes from images, deploys Slurm or Kubernetes and monitors (formerly Bright Cluster Manager)",
   "concept": "base-command-manager",
   "stem": "An operations team receives 64 new GPU servers. They want one tool to network-boot the nodes from a standard OS image, deploy Slurm or Kubernetes on them, and then watch node health from a central console. Which NVIDIA product fits?",
   "options": [
    "NVIDIA GPU Operator",
    "NVIDIA Data Center GPU Manager (DCGM)",
    "NVIDIA NGC catalog",
    "NVIDIA Base Command Manager (BCM)"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA Base Command Manager provisions, manages and monitors AI and HPC clusters: nodes network-boot from images held on the head node, and BCM deploys workload managers such as Slurm or Kubernetes (with Run:ai). Version 10 merged Bright Cluster Manager into Base Command Manager, so older material and some exam items may still say Bright.",
   "whyWrong": {
    "0": "The GPU Operator installs GPU software inside an existing Kubernetes cluster. It does not install operating systems or deploy Slurm.",
    "1": "DCGM monitors and diagnoses GPUs, but it does not provision nodes or deploy schedulers.",
    "2": "NGC distributes containers, models and Helm charts; it does not manage cluster nodes."
   },
   "lesson": "lessons/L13-1.html#bcm",
   "source": {
    "label": "NVIDIA Base Command Manager",
    "url": "https://www.nvidia.com/en-us/data-center/base-command-manager/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-041",
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "OPS-3"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Nsight Systems shows a job's CPU, GPU and communication activity on one timeline to find idle gaps",
   "concept": "nsight-systems-profiling",
   "stem": "A training job's dashboard shows its GPUs alternating between busy and idle every step, and the team cannot tell whether data loading, CPU-side code or communication is to blame. Which NVIDIA tool shows CPU threads, CUDA kernels, memory copies and communication on one timeline so they can find the gap?",
   "options": [
    "NVIDIA UFM",
    "DCGM health watches",
    "NVIDIA Nsight Systems",
    "NVIDIA Base Command Manager"
   ],
   "answer": [
    2
   ],
   "explanation": "Nsight Systems is NVIDIA's system-wide profiler. It records CPU and GPU activity, CUDA API calls, memory transfers and, in multinode mode, network metrics on a unified timeline, so engineers see exactly where the GPUs wait. Fleet telemetry such as DCGM shows that something is wrong; profiling shows why.",
   "whyWrong": {
    "0": "UFM manages and monitors the InfiniBand fabric. It cannot show what the job's CPU threads and GPU kernels are doing.",
    "1": "Health watches flag hardware problems; they do not trace the application's code and kernels over time.",
    "3": "BCM provisions and manages the cluster; it does not profile one application's execution."
   },
   "lesson": "lessons/L13-1.html#workloads",
   "source": {
    "label": "NVIDIA Nsight Systems",
    "url": "https://developer.nvidia.com/nsight-systems"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-042",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "hard",
   "type": "trap",
   "tests": "NetQ is for Spectrum-X/Cumulus Ethernet fabrics; UFM is for InfiniBand",
   "concept": "netq-vs-ufm",
   "stem": "An AI factory uses NVIDIA Spectrum-X Ethernet for its compute fabric. The network team wants real-time telemetry, configuration validation and troubleshooting across the switches and SuperNICs. A colleague insists, \"UFM is NVIDIA's fabric manager, so use UFM.\" Which tool is designed for this Ethernet fabric?",
   "options": [
    "NVIDIA NetQ",
    "NVIDIA UFM, because it manages every NVIDIA network",
    "NVIDIA DCGM Exporter",
    "NVIDIA Nsight Systems"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA NetQ is the network operations toolset for NVIDIA Ethernet (Cumulus and Spectrum-X) fabrics and NVLink Switches: agents on switches and hosts stream telemetry, and NetQ validates settings such as RoCE configuration and pinpoints problems. NVIDIA UFM plays the equivalent role for InfiniBand fabrics.",
   "whyWrong": {
    "1": "UFM is the management platform for InfiniBand fabrics. Choosing it for Spectrum-X Ethernet is the look-alike trap.",
    "2": "DCGM Exporter publishes GPU metrics to Prometheus; it does not validate switch configurations or trace network events.",
    "3": "Nsight Systems profiles an application on a timeline; it is not an operations tool for switches and NICs."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA NetQ",
    "url": "https://www.nvidia.com/en-us/networking/ethernet-switching/netq/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-043",
   "domain": "OPS",
   "objective": "OPS-2",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Topology-aware (block) scheduling keeps a job inside one NVL72 NVLink domain",
   "concept": "topology-aware-scheduling",
   "stem": "On a cluster of GB200 NVL72 racks, a 16-node training job runs much slower when its nodes land in two different racks than when they all sit in one rack. What scheduling capability fixes this?",
   "options": [
    "First-come, first-served scheduling with a longer job queue and backfill",
    "Topology-aware scheduling, such as Slurm's topology/block plugin",
    "GPU time-slicing so that more jobs can share each GPU",
    "Doubling the walltime limit of the job"
   ],
   "answer": [
    1
   ],
   "explanation": "Each GB200 NVL72 rack is one NVLink domain. NVIDIA explains that Slurm's topology/block plugin models each NVLink domain as a scheduling block and keeps jobs inside one block, and Base Command Manager 11 added topology/block support for GB200. On Kubernetes, NVIDIA Run:ai and the KAI Scheduler offer topology-aware placement.",
   "whyWrong": {
    "0": "Queue order does not control where nodes are placed; the job can still be split across racks.",
    "2": "Time-slicing shares GPUs between jobs. It does not keep one job's nodes inside the same NVLink domain.",
    "3": "More time lets the slow job finish, but it stays slow because the placement is wrong."
   },
   "lesson": "lessons/L14-1.html#slurm",
   "source": {
    "label": "Achieving Peak System and Workload Efficiency on NVIDIA GB200 NVL72 with Slurm Block Scheduling (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/achieving-peak-system-and-workload-efficiency-on-nvidia-gb200-nvl72-with-slurm-block-scheduling/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-044",
   "domain": "OPS",
   "objective": "OPS-2",
   "secondary": [
    "EAK-6"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "The NIM Operator's NIMCache pre-caches models so NIM replicas scale out quickly on Kubernetes",
   "concept": "nim-operator",
   "stem": "A team runs a dozen NIM inference microservices on Kubernetes. Every time a pod scales out, it downloads a large model from NGC again, so new replicas take many minutes to start serving. What is the best fix?",
   "options": [
    "The NVIDIA NIM Operator, which pre-caches models on persistent storage",
    "Turn off autoscaling and keep the peak number of replicas running all the time",
    "Bake every model into a custom image and rebuild the image whenever a model changes",
    "Move the NIMs to Slurm, which downloads models faster than Kubernetes"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's NIM Operator manages the life cycle of NIM microservices on Kubernetes. Its NIMCache resource downloads models once to persistent storage so new pods reuse them across restarts and scaling, and its NIMService resource handles deployment and autoscaling, for example on custom Prometheus metrics.",
   "whyWrong": {
    "1": "This hides the start-up delay by wasting GPUs around the clock; caching fixes the actual cause.",
    "2": "It can work, but it adds a manual build pipeline for every model and version that the NIM Operator already handles.",
    "3": "The scheduler does not change download time; the model is fetched again unless it is cached."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA NIM Operator",
    "url": "https://docs.nvidia.com/nim-operator/latest/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-045",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "multi",
   "tests": "The Network Operator deploys the DOCA-OFED driver, RDMA device plugins and secondary pod networks",
   "concept": "network-operator-components",
   "stem": "Multi-node training pods on a Kubernetes cluster need GPUDirect RDMA over the InfiniBand or RoCE fabric. Which tasks does the NVIDIA Network Operator handle? Select all that apply.",
   "options": [
    "Deploying the NVIDIA networking driver (DOCA-OFED) on the nodes",
    "Starting all of a distributed job's pods together or not at all",
    "Exposing RDMA devices to pods through device plugins such as the RDMA shared device plugin",
    "Setting up secondary pod networks, for example with Multus CNI and an IPAM plugin",
    "Installing the NVIDIA GPU driver and DCGM Exporter on the GPU nodes"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "NVIDIA's Network Operator deployment guide shows a NicClusterPolicy that installs the DOCA-OFED driver, the RDMA shared device plugin (or an SR-IOV device plugin) and secondary networking with Multus CNI and IPAM. Running it alongside the GPU Operator enables GPUDirect RDMA for pods.",
   "whyWrong": {
    "1": "That is gang scheduling, done by schedulers such as the KAI Scheduler or Run:ai, not by the Network Operator.",
    "4": "That is the GPU Operator's job. The two operators are designed to run side by side."
   },
   "lesson": "lessons/L14-1.html#network-operator",
   "source": {
    "label": "NVIDIA Network Operator Deployment Guide with Kubernetes",
    "url": "https://docs.nvidia.com/networking/display/kubernetes2570/deployment-guide-kubernetes.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-046",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "OPS-4"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "MIG-partitioned GPUs need per-instance monitoring (DCGM GPU instance metrics), not whole-GPU figures",
   "concept": "mig-instance-monitoring",
   "stem": "An H100 is split into seven MIG instances for seven teams. The dashboard shows only whole-GPU figures, and a manager concludes from a low overall number that \"none of the teams is really using its slice.\" What is the better monitoring practice?",
   "options": [
    "Trust the whole-GPU figure, because MIG instances cannot be monitored one by one",
    "Turn MIG off whenever metrics are needed, then turn it back on",
    "Monitor each MIG instance as its own entity with DCGM per-instance metrics",
    "Estimate each team's share from the rack's power readings"
   ],
   "answer": [
    2
   ],
   "explanation": "With MIG, each instance has its own compute and memory, so one busy team can sit next to idle ones and a whole-GPU figure hides that. NVIDIA DCGM can report metrics at GPU-instance or compute-instance granularity, and DCGM Exporter publishes both full-GPU and per-MIG-instance series. NVIDIA's MIG guide recommends DCGM for monitoring MIG devices.",
   "whyWrong": {
    "0": "DCGM treats GPU instances and compute instances as monitoring entities, so per-team visibility is available.",
    "1": "Reconfiguring MIG disrupts the teams' workloads and still would not show per-team usage.",
    "3": "Rack power cannot be split by MIG instance; it mixes every device in the rack."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "NVIDIA GPU Telemetry: DCGM Exporter",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-telemetry/latest/dcgm-exporter.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-047",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "hard",
   "type": "compare",
   "tests": "DCGM passive health watches run in the background during jobs; active diagnostics are invasive and need exclusive GPUs",
   "concept": "dcgm-passive-vs-active",
   "stem": "An administrator wants to check GPUs both while user jobs are running and when a node is suspected of a hardware fault. How do DCGM's two health approaches differ?",
   "options": [
    "Passive checks run stress tests on idle GPUs, while active checks only read log files",
    "Both run the same tests; the active approach simply runs them more often",
    "Active diagnostics are safe to run at any time without affecting running jobs",
    "Passive health watches sample telemetry in the background with little overhead; active diagnostics run test loads and need the GPU to themselves"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's DCGM documentation describes passive, background health monitoring that spots problems with low overhead while workloads run, short readiness checks before work is admitted, and longer active diagnostics that apply test workloads, can take tens of minutes and need exclusive GPU access, for investigating suspected hardware problems.",
   "whyWrong": {
    "0": "This reverses them. Passive watches read telemetry; active diagnostics apply test workloads.",
    "1": "They differ in kind: background observation versus deliberate, invasive testing.",
    "2": "Longer active diagnostics need exclusive access to the GPU, so they run when the node is drained or under investigation."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM: Health Monitoring",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/health-monitoring.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-048",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "OPS-1"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "One consistently slow GPU (a straggler) stalls synchronous training; detect it, drain it and resume",
   "concept": "straggler-detection",
   "stem": "A 512-GPU synchronous training job's throughput drops 25% with no errors reported. Per-GPU telemetry shows one GPU consistently finishing its share of each step later than the rest, so every other GPU waits at each all-reduce. What is this pattern, and what is the usual response?",
   "options": [
    "Normal scaling loss: add more GPUs to make up the difference",
    "A storage bottleneck: copy the whole dataset onto local NVMe drives on every node",
    "A straggler: find the slow GPU's node, drain it and resume from a checkpoint",
    "A scheduler fault: resubmit the job with a higher priority"
   ],
   "answer": [
    2
   ],
   "explanation": "In synchronous training every step waits for the slowest rank. NVIDIA's NeMo resiliency features, from the NVIDIA Resiliency Extension, include straggler detection that scores each GPU's relative performance and can stop the job so the slow node is removed before resuming from the last checkpoint. NVIDIA Mission Control builds autonomous recovery on these capabilities for GB200 NVL72.",
   "whyWrong": {
    "0": "Extra GPUs only add more ranks that wait for the same slow one. The cause is one underperformer, not scale itself.",
    "1": "A storage problem would slow many ranks, not leave one GPU consistently late.",
    "3": "Priority changes queue order, not how fast an already running rank computes."
   },
   "lesson": "lessons/L13-1.html#workloads",
   "source": {
    "label": "NVIDIA NeMo Framework User Guide: Resiliency Features",
    "url": "https://docs.nvidia.com/nemo-framework/user-guide/latest/resiliency.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-049",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "vGPU supports VM live migration (vMotion); GPU passthrough does not",
   "concept": "vgpu-live-migration",
   "stem": "A bank runs GPU-accelerated VDI and inference VMs on VMware vSphere. Hosts must be patched every month without shutting the VMs down. Which way of giving the VMs GPU access fits this requirement best?",
   "options": [
    "GPU passthrough, which gives each VM an entire physical GPU at full performance",
    "Running the workloads directly on the hypervisor host, outside any VM",
    "GPU time-slicing in Kubernetes on the hypervisor host",
    "NVIDIA vGPU, which supports live migration (vMotion) and suspend-resume"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's vGPU FAQ notes that vGPU mode supports live migration and suspend-resume, while GPU passthrough assigns a whole GPU to one VM and does not support live migration. During migration the hypervisor copies memory, the vGPU framebuffer and execution state to the target host so applications keep running. Some features, such as unified memory and profilers, must be off for migration.",
   "whyWrong": {
    "0": "Passthrough gives top performance but does not support live migration, so the VMs must stop during host maintenance.",
    "1": "That gives up the VM isolation the bank relies on and still needs downtime when the host is patched.",
    "2": "Kubernetes time-slicing shares GPUs among containers; it is not how vSphere VMs receive GPUs or migrate."
   },
   "lesson": "lessons/L05-1.html#vgpu-arch",
   "source": {
    "label": "NVIDIA Virtual GPU FAQ: Deployment",
    "url": "https://docs.nvidia.com/vgpu/faq/latest/deployment.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M3-050",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "compare",
   "tests": "MPS = concurrent sharing with shared scheduling and limited isolation; MIG = hardware-isolated instances",
   "concept": "mps-sharing",
   "stem": "Several cooperating MPI processes each use only a small part of one GPU. How does CUDA Multi-Process Service (MPS) compare with Multi-Instance GPU (MIG) for sharing that GPU?",
   "options": [
    "MPS runs the processes' kernels concurrently in separate address spaces but shares scheduling hardware with limited fault isolation; MIG gives hardware-isolated instances",
    "MPS splits the GPU into up to seven hardware-isolated instances, while MIG makes processes take turns",
    "MPS and MIG are identical; MPS is simply the older name for MIG",
    "MPS gives each process its own memory controllers and its own slice of L2 cache"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's MIG user guide explains that MPS lets cooperative processes share GPU compute concurrently and can cap each client's SM use by percentage, but the scheduling hardware stays shared and MPS does not provide full error isolation between clients. MIG gives each instance its own SMs, L2 slices, memory controllers and memory, with fault isolation. MPS can also run inside a MIG instance.",
   "whyWrong": {
    "1": "This swaps them: hardware-isolated instances are MIG, and taking turns describes time-slicing.",
    "2": "They are different mechanisms and can even be combined, with MPS running inside a MIG instance.",
    "3": "Dedicated memory paths and L2 slices are MIG features. MPS clients share the GPU's hardware."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "NVIDIA Multi-Instance GPU User Guide: Concepts",
    "url": "https://docs.nvidia.com/datacenter/tesla/mig-user-guide/610/concepts.html"
   },
   "verified": "2026-12-04"
  }
 ]
};
