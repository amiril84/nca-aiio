/* NCA-AIIO Master Study Hub: question bank mock-1. Original questions; facts checked on NVIDIA sites 2026-12-04. */
window.QUIZ_BANK = {
 "id": "mock-1",
 "title": "Mock exam 1",
 "prefix": "M1",
 "description": "Full-length practice exam covering the whole NCA-AIIO blueprint: 50 questions in the exam's domain weights.",
 "built": "2026-12-04",
 "questions": [
  {
   "id": "M1-001",
   "domain": "EAK",
   "objective": "EAK-1",
   "secondary": [
    "INF-7"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A research team runs data-parallel training of a vision model on 16 GPUs spread across two servers. Profiling shows that most idle time in each step is spent exchanging gradients between the GPUs. Which NVIDIA library does that GPU-to-GPU gradient exchange, and is therefore the first one to look at?",
   "options": [
    "cuDNN (CUDA Deep Neural Network library)",
    "TensorRT (NVIDIA's inference optimizer and runtime)",
    "NCCL (NVIDIA Collective Communications Library)",
    "cuBLAS (CUDA Basic Linear Algebra Subroutines)"
   ],
   "answer": [
    2
   ],
   "explanation": "NCCL implements multi-GPU and multi-node collectives such as all-reduce, all-gather and broadcast. It is topology-aware and runs over PCIe, NVLink and InfiniBand or Ethernet, within a node and across nodes. Frameworks such as PyTorch call NCCL to all-reduce gradients in data-parallel training, so slow gradient exchange points to NCCL and the network underneath it.",
   "whyWrong": {
    "0": "cuDNN provides deep-learning building blocks such as convolutions and activations that run on each GPU. It computes; it does not move gradients between GPUs.",
    "1": "TensorRT optimizes a trained model for inference. It plays no part in exchanging gradients during training.",
    "3": "cuBLAS does dense linear algebra (matrix maths) on a GPU. Like cuDNN it is compute, not communication."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "NVIDIA Developer: NCCL",
    "url": "https://developer.nvidia.com/nccl"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-002",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "trap",
   "stem": "During its pilot, a bank's AI team pulled free containers from the NGC catalog. For production the CIO now requires security patching, long-term supported release branches and a vendor support contract for the AI software running on its certified servers. What should the team adopt?",
   "options": [
    "Keep using the NGC catalog, because every container listed there already includes enterprise support",
    "NVIDIA AI Enterprise, the licensed platform with production branches and enterprise support",
    "The CUDA Toolkit, which bundles a support contract for every framework built on CUDA",
    "NVIDIA DGX Cloud, because only NVIDIA-hosted infrastructure can receive enterprise support"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's licensing guide describes the path: start with the open, freely available NGC libraries and frameworks to experiment, then move to an NVIDIA AI Enterprise subscription for production. The subscription adds NVIDIA Enterprise Support, production and long-term release branches and security patching. NGC is where you download from; AI Enterprise is what makes it supported.",
   "whyWrong": {
    "0": "This is the trap. NGC is the catalog that hosts the software, and much of it is free to use. Enterprise support, production branches and security commitments come with an NVIDIA AI Enterprise subscription.",
    "2": "The CUDA Toolkit is the developer platform for writing GPU code. It is not a support subscription for an AI software stack.",
    "3": "NVIDIA AI Enterprise is supported on premises, in the cloud and at the edge, including on NVIDIA-Certified Systems. Moving to NVIDIA's cloud is not required."
   },
   "lesson": "lessons/L05-1.html#aie",
   "source": {
    "label": "NVIDIA AI Enterprise Licensing Guide: platform overview",
    "url": "https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/platform-overview.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-003",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Which of the following are delivered as part of the NVIDIA AI Enterprise software platform? Select all that apply.",
   "options": [
    "Kubernetes operators such as the NVIDIA GPU Operator and Network Operator",
    "NVIDIA NIM inference microservices",
    "NVIDIA BlueField-3 DPU cards",
    "NVIDIA NeMo, for building and customizing generative AI models",
    "NVIDIA DGX B200 systems"
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explanation": "NVIDIA describes AI Enterprise in two layers. The application layer holds AI frameworks, NIM microservices, NeMo and SDKs. The infrastructure layer holds GPU drivers, Kubernetes operators (GPU Operator, Network Operator, NIM Operator), NVIDIA Run:ai and cluster management tools. Hardware such as DGX systems and BlueField DPUs is bought separately.",
   "whyWrong": {
    "2": "BlueField-3 is hardware. NVIDIA AI Enterprise is software that runs on GPU and DPU hardware; buying the licence does not ship DPU cards.",
    "4": "DGX B200 is a hardware system. AI Enterprise software runs on it, but the system is not part of the software platform."
   },
   "lesson": "lessons/L05-1.html#aie",
   "source": {
    "label": "NVIDIA AI Enterprise documentation",
    "url": "https://docs.nvidia.com/ai-enterprise/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-004",
   "domain": "EAK",
   "objective": "EAK-2",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A retailer fine-tuned a large language model on a 32-GPU InfiniBand cluster over two weeks. It now has to serve the model to customers with a strict response-time target, and traffic swings sharply between day and night. Which serving design is MOST appropriate?",
   "options": [
    "Optimize the model (for example TensorRT-LLM in a NIM) and run autoscaling replicas behind a load balancer",
    "Reserve the full 32-GPU InfiniBand training cluster permanently for the chatbot so capacity never runs short",
    "Move serving to CPU-only servers, since serving needs only a small fraction of the compute used in training",
    "Queue customer requests and run them in large nightly batches so every GPU stays fully utilized"
   ],
   "answer": [
    0
   ],
   "explanation": "Training and inference have different binding constraints. Training is throughput-bound and needs fast GPU-to-GPU communication for long runs. Inference is judged on latency, throughput per GPU and cost per request, and it must follow user demand. Optimizing the model (quantization, layer fusion with TensorRT or TensorRT-LLM), packaging it (NIM) and scaling replicas horizontally fits that profile.",
   "whyWrong": {
    "1": "This works but is not the best fit. Training needed tightly coupled GPUs for weeks; serving needs low latency per request and capacity that follows demand. A fixed training cluster sits idle at night and cannot grow at peak.",
    "2": "Per-request compute is smaller, but a large language model with a strict response-time target still needs GPU acceleration. CPU-only serving would miss the latency target.",
    "3": "Batch inference suits offline scoring. Customers waiting for a chat reply cannot wait until night, so this breaks the response-time requirement."
   },
   "lesson": "lessons/L02-1.html#train-infer",
   "source": {
    "label": "NVIDIA TensorRT",
    "url": "https://developer.nvidia.com/tensorrt"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-005",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "compare",
   "stem": "Which characteristic is typically MORE important when training a large deep-learning model than when serving it to users?",
   "options": [
    "Consistently low latency for each individual user request, measured at the 99th percentile",
    "Scaling the number of model replicas up and down within minutes as user traffic rises and falls",
    "Running close to where data is created, such as on edge devices in stores, cameras or delivery vehicles",
    "High-bandwidth GPU-to-GPU communication for weeks, plus memory for gradients and optimizer states"
   ],
   "answer": [
    3
   ],
   "explanation": "Training runs large batches of data through the network repeatedly and updates the weights, so it needs many GPUs working together, fast interconnects to synchronize gradients, and memory for the extra training state. Inference uses the trained model on new data, often in small batches, so latency, efficiency and elastic scaling matter more.",
   "whyWrong": {
    "0": "Per-request latency is the headline metric for inference, not training.",
    "1": "Elastic replicas are an inference serving pattern. A training job usually keeps a fixed set of GPUs for its whole run.",
    "2": "Edge placement is common for inference. Large training jobs run in data centers or the cloud."
   },
   "lesson": "lessons/L02-1.html#train-infer",
   "source": {
    "label": "NVIDIA blog: training vs inference",
    "url": "https://blogs.nvidia.com/blog/difference-deep-learning-training-inference-ai/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-006",
   "domain": "EAK",
   "objective": "EAK-2",
   "secondary": [
    "INF-1"
   ],
   "difficulty": "hard",
   "type": "trap",
   "stem": "An architect says: 'Inference is always lightweight, so any model we can train can be served from one small GPU.' Which statement BEST corrects this?",
   "options": [
    "The architect is right: inference never needs more than one GPU per model, whatever its size",
    "Sizing depends on model size, precision and latency target; large models may need several GPUs",
    "Inference always needs exactly the same GPUs as training, because the model's weights are identical",
    "Inference needs more than one GPU only when the model was originally trained in FP32 precision"
   ],
   "answer": [
    1
   ],
   "explanation": "Inference uses less compute per request than training, but large models still need their weights in GPU memory plus per-request working memory. NVIDIA notes that as models grow, especially reasoning models, they need more compute for inference, which is why platforms such as NVLink-connected multi-GPU systems are also used for serving. Watch for absolute words (always, never) in answer options.",
   "whyWrong": {
    "0": "The absolute word 'never' is the giveaway. Very large language models are routinely split across several GPUs for inference.",
    "2": "Also absolute. Inference usually needs far less than training and can run at lower precision, but 'less' is not 'always tiny'.",
    "3": "Training precision is not the deciding factor. Serving needs follow the model's size at the serving precision, the request volume and the latency target."
   },
   "lesson": "lessons/L02-1.html#precision",
   "source": {
    "label": "NVIDIA glossary: AI inference",
    "url": "https://www.nvidia.com/en-in/glossary/ai-inference/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-007",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An insurer's analysts hand-pick 40 features from claim records (claim amount, policy age, number of prior claims) and train a gradient-boosted tree model to flag likely fraud. How is this approach BEST classified?",
   "options": [
    "Deep learning, because the model improves by learning patterns from labelled examples",
    "Rule-based AI rather than machine learning, because humans chose which features to use",
    "Machine learning but not deep learning: it learns from data, using features people engineered",
    "Generative AI, because the model generates a new fraud score for every incoming claim"
   ],
   "answer": [
    2
   ],
   "explanation": "AI is the broad field; machine learning is the part of AI where systems learn from data; deep learning is the part of machine learning that uses many-layered neural networks. A key difference is feature engineering: deep learning can learn representations directly from raw data, while classic machine learning usually relies on features people design.",
   "whyWrong": {
    "0": "Learning from data makes it machine learning. Deep learning specifically uses multi-layer neural networks that learn features from raw data; tree models on hand-made features are not deep learning.",
    "1": "Choosing features is not writing rules. The model still learns its decision thresholds from the data, which makes it machine learning.",
    "3": "A score or label is a prediction. Generative AI creates new content such as text, images or code."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA glossary: deep learning",
    "url": "https://www.nvidia.com/en-us/glossary/deep-learning/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-008",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Which statements correctly describe how AI, machine learning and deep learning relate to each other? Select all that apply.",
   "options": [
    "Every AI system is a machine learning system",
    "Deep learning accuracy usually keeps improving as more data is provided, which is one reason it pairs well with GPUs and large datasets",
    "Deep learning is a subset of machine learning, which is itself a subset of AI",
    "Deep learning uses multi-layer neural networks that can learn useful features directly from raw data such as pixels or text",
    "Machine learning always requires GPUs, while deep learning runs efficiently on CPUs"
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explanation": "NVIDIA describes the three as concentric circles: AI is the largest and oldest idea, machine learning sits inside it, and deep learning sits inside machine learning. Deep learning's many layers learn representations from raw data without hand-coded features, and its accuracy tends to rise with more data, which demands the parallel compute GPUs provide.",
   "whyWrong": {
    "0": "Rule-based expert systems are AI but do not learn from data. AI is the larger circle that contains machine learning.",
    "4": "This reverses reality and uses an absolute. Many classic machine learning models run fine on CPUs; deep learning is the workload that most needs GPU parallelism."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA glossary: deep learning",
    "url": "https://www.nvidia.com/en-us/glossary/deep-learning/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-009",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "medium",
   "type": "multi",
   "stem": "Which factors are widely credited with the rapid progress and adoption of AI over roughly the past decade? Select all that apply.",
   "options": [
    "Better algorithms and model architectures, such as the transformer",
    "Single-thread CPU performance continuing to double every couple of years",
    "The availability of very large datasets to learn from",
    "A sharp drop in the amount of data organizations collect, making models easier to train",
    "GPU-accelerated computing that made training large neural networks practical"
   ],
   "answer": [
    0,
    2,
    4
   ],
   "explanation": "NVIDIA credits the deep-learning 'big bang' to a combination: algorithmic advances (convolutional networks, back-propagation and later transformers), huge datasets, and GPUs that made the massive parallel training computation affordable. Cloud access and open frameworks then spread adoption.",
   "whyWrong": {
    "1": "The opposite happened: CPU single-thread gains slowed as Moore's law faded, which is why accelerated computing on GPUs took over.",
    "3": "Data volumes exploded rather than shrank. More data is one of the drivers, not a brake."
   },
   "lesson": "lessons/L02-1.html#evolution",
   "source": {
    "label": "NVIDIA blog: Accelerating AI with GPUs",
    "url": "https://blogs.nvidia.com/blog/accelerating-ai-artificial-intelligence-gpus/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-010",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "trap",
   "stem": "Neural networks were described decades before deep learning took off around 2012. Which explanation BEST accounts for that timing?",
   "options": [
    "Neural networks were first invented in 2012, so there was nothing to train before then",
    "CPUs overtook GPUs in parallel throughput around 2012, making large training runs affordable",
    "Deep learning stopped needing labelled training data, so models could be built much faster",
    "GPUs made massive parallel training affordable, and large labelled datasets became available"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's account of the deep-learning breakthrough: the algorithms existed (LeCun's convolutional networks, Hinton's back-propagation work), but they needed enormous compute and data. Google Brain's early cat-recognition result took about 2,000 CPUs; researchers then showed GPUs could do such training far more cheaply, and together with big datasets this ignited modern AI.",
   "whyWrong": {
    "0": "This is the trap. The core ideas (neural networks, convolutional nets, back-propagation) are decades older; what changed around 2012 was the means to train them at scale.",
    "1": "GPUs, not CPUs, offer far higher parallel throughput; researchers moved deep learning onto GPUs at that time.",
    "2": "Deep learning needs more data, not less. Large datasets were one of the enablers."
   },
   "lesson": "lessons/L04-1.html#rise",
   "source": {
    "label": "NVIDIA blog: Accelerating AI with GPUs",
    "url": "https://blogs.nvidia.com/blog/accelerating-ai-artificial-intelligence-gpus/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-011",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An automaker wants to test new robot paths and a reworked assembly-line layout in a physically accurate virtual copy of its plant before changing anything on the real factory floor. Which AI use case and NVIDIA platform does this describe?",
   "options": [
    "An industrial digital twin, built with NVIDIA Omniverse",
    "A recommender system, built with NVIDIA Merlin",
    "Conversational AI, built with NVIDIA Riva",
    "Cybersecurity anomaly detection, built with NVIDIA Morpheus"
   ],
   "answer": [
    0
   ],
   "explanation": "A digital twin is a virtual model of a real facility or product used to simulate and optimize it. NVIDIA Omniverse is the platform for industrial digital twins and robot simulation, letting teams test layout, robot and process changes in simulation before applying them physically.",
   "whyWrong": {
    "1": "Recommender systems predict which products or content a user will want. They do not simulate a factory.",
    "2": "Riva is NVIDIA's speech AI (speech recognition and synthesis). It does not model physical spaces.",
    "3": "Morpheus targets security use cases such as spotting unusual network or user behaviour, not factory simulation."
   },
   "lesson": "lessons/L01-1.html#factory",
   "source": {
    "label": "NVIDIA Omniverse",
    "url": "https://www.nvidia.com/en-us/omniverse/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-012",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A retailer is reviewing four AI project proposals. Which one is BEST suited to generative AI rather than predictive (discriminative) AI?",
   "options": [
    "Classifying each card transaction at checkout as fraudulent or legitimate in real time",
    "Drafting first-pass product descriptions from product attributes for copywriters to edit",
    "Forecasting next month's demand for every product in each store from past sales",
    "Detecting damaged packages in warehouse camera images before they are shipped"
   ],
   "answer": [
    1
   ],
   "explanation": "Generative AI creates new content such as text, images, audio or code based on its inputs. Writing product copy from attributes is content creation. The other three ask a model to label, detect or forecast from existing data, which is what predictive AI is for. Several options 'could' use AI; the question asks which BEST fits generative AI.",
   "whyWrong": {
    "0": "Assigning a label to an input is classification, a predictive task. Generative AI could help, but it is not the natural fit.",
    "2": "Forecasting a number from past data is a predictive (regression or time-series) task.",
    "3": "Spotting defects in images is detection or classification, which predictive computer vision handles well."
   },
   "lesson": "lessons/L03-1.html#enterprise",
   "source": {
    "label": "NVIDIA glossary: generative AI",
    "url": "https://www.nvidia.com/en-us/glossary/generative-ai/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-013",
   "domain": "EAK",
   "objective": "EAK-6",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A logistics company wants to self-host an open large language model on its own GPU servers within days, expose it to internal applications through a standard API, and avoid hand-tuning an inference engine for each GPU type. Which NVIDIA offering fits BEST?",
   "options": [
    "NVIDIA NeMo Curator data-curation pipelines",
    "NVIDIA DGX Cloud managed AI platform",
    "NVIDIA TAO model-adaptation toolkit",
    "NVIDIA NIM inference microservices"
   ],
   "answer": [
    3
   ],
   "explanation": "NIM packages a model with an optimized inference engine (for example TensorRT-LLM) in a container that can be deployed with a single command on NVIDIA GPUs in the data center, cloud or workstation. NIM picks optimized settings for the model and GPU combination and exposes industry-standard APIs. Production use is supported through NVIDIA AI Enterprise.",
   "whyWrong": {
    "0": "NeMo Curator prepares and cleans large datasets for training. It does not serve models.",
    "1": "DGX Cloud is NVIDIA's AI platform delivered in the cloud. The requirement is to self-host on the company's own servers.",
    "2": "TAO fine-tunes and adapts vision models; it is not a serving runtime for large language models."
   },
   "lesson": "lessons/L03-1.html#platform",
   "source": {
    "label": "NVIDIA Developer: NIM",
    "url": "https://developer.nvidia.com/nim"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-014",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "hard",
   "type": "trap",
   "stem": "An older design document specifies 'NVIDIA Triton Inference Server' to serve models built in PyTorch, ONNX and TensorRT. A colleague says Triton was discontinued, so the design must be redone. What is the accurate position?",
   "options": [
    "It was retired and replaced by TensorRT, which now handles model serving on its own",
    "It was renamed NVIDIA NIM, so any NIM container is now the same product as Triton",
    "It still exists: renamed NVIDIA Dynamo-Triton in March 2025, and still multi-framework",
    "It only ever served TensorRT engines, so PyTorch and ONNX models need another server"
   ],
   "answer": [
    2
   ],
   "explanation": "On 18 March 2025 Triton Inference Server joined the NVIDIA Dynamo platform and was renamed NVIDIA Dynamo-Triton. It still deploys models across major frameworks with features such as dynamic batching. NVIDIA also positions NVIDIA Dynamo as the successor for large-scale distributed LLM serving. Exam items written earlier may still say 'Triton Inference Server', so recognize both names.",
   "whyWrong": {
    "0": "TensorRT optimizes models and provides a runtime; it is one of the backends Triton serves. It is not a replacement serving platform.",
    "1": "NIM is a separate offering: prebuilt model microservices. A rename to NIM did not happen.",
    "3": "Triton has always been multi-framework, serving TensorRT, PyTorch, ONNX, Python and more."
   },
   "lesson": "lessons/L02-1.html#naming",
   "source": {
    "label": "NVIDIA Developer: Dynamo-Triton",
    "url": "https://developer.nvidia.com/dynamo-triton"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-015",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A hospital genomics lab wants to cut the time for secondary analysis of DNA sequencing data (aligning reads to a reference genome and calling variants) from many hours on CPUs, while keeping the industry-standard tools it already trusts. Which NVIDIA software is designed for this?",
   "options": [
    "NVIDIA Parabricks (NVIDIA Clara for genomics)",
    "NVIDIA BioNeMo (NVIDIA Clara for biopharma)",
    "NVIDIA Holoscan sensor-processing platform",
    "NVIDIA Riva speech and translation SDK"
   ],
   "answer": [
    0
   ],
   "explanation": "Parabricks is NVIDIA's software suite for secondary analysis of next-generation sequencing data. It provides GPU-accelerated versions of trusted open-source tools for alignment and variant calling (for example GATK-based pipelines and DeepVariant). Older material calls it 'Clara Parabricks'; NVIDIA's current pages say NVIDIA Parabricks under Clara for genomics.",
   "whyWrong": {
    "1": "BioNeMo is the tempting look-alike: it is also for life sciences, but it targets AI-driven drug discovery (protein structure, molecule generation), not sequencing analysis.",
    "2": "Holoscan processes streaming sensor data, for example in medical devices. It is not a genomics pipeline.",
    "3": "Riva is speech AI. It has nothing to do with DNA analysis."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Clara for Genomics",
    "url": "https://www.nvidia.com/en-us/clara/genomics/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-016",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Which pairings of NVIDIA software and AI life-cycle stage are correct? Select all that apply.",
   "options": [
    "RAPIDS cuDF: speeding up data preparation (ETL) on GPUs",
    "DCGM: defining and training neural network layers",
    "TensorRT: optimizing a trained model for fast inference",
    "NCCL: serving a trained model to end users through an API",
    "NeMo Curator: cleaning, filtering and deduplicating large text datasets before LLM training"
   ],
   "answer": [
    0,
    2,
    4
   ],
   "explanation": "A typical life cycle runs data preparation, model training or customization, optimization, deployment and monitoring. RAPIDS cuDF accelerates DataFrame work (including pandas with zero code changes). NeMo Curator prepares high-quality datasets for LLM training. TensorRT applies quantization, layer and tensor fusion and kernel tuning to speed up inference.",
   "whyWrong": {
    "1": "DCGM (Data Center GPU Manager) monitors and diagnoses GPUs. Layers are defined and trained in frameworks such as PyTorch.",
    "3": "NCCL moves data between GPUs (collectives such as all-reduce). Serving is the job of tools like NIM or Dynamo-Triton."
   },
   "lesson": "lessons/L05-1.html#workflow",
   "source": {
    "label": "NVIDIA NeMo Curator",
    "url": "https://developer.nvidia.com/nemo-curator"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-017",
   "domain": "EAK",
   "objective": "EAK-7",
   "secondary": [
    "EAK-6"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A company's customer-service chatbot is already in production. Compliance now requires it to refuse off-topic requests and block attempts to extract personal data, enforced at run time without retraining the model. Which NVIDIA component should the team add?",
   "options": [
    "NVIDIA NeMo Customizer, to fine-tune the model again on refusal examples",
    "NVIDIA TensorRT-LLM, to compile a faster, more efficient version of the model",
    "NVIDIA NeMo Curator, to clean personal data out of the original training set",
    "NVIDIA NeMo Guardrails, adding input and output rails around the LLM"
   ],
   "answer": [
    3
   ],
   "explanation": "NeMo Guardrails adds programmable rails before and after LLM calls without changing the model. Input rails can block unsafe or off-topic prompts, output rails can stop sensitive data leaking, and topical, safety and security rails cover the three common needs. It belongs to the deployment stage of the AI life cycle.",
   "whyWrong": {
    "0": "Fine-tuning is retraining, which the requirement rules out, and it cannot guarantee a rule is enforced on every request.",
    "1": "TensorRT-LLM improves speed and efficiency. It does not filter what users ask or what the model answers.",
    "2": "Curator works before training. The requirement is a run-time control on a model that is already deployed."
   },
   "lesson": "lessons/L03-1.html#risks",
   "source": {
    "label": "NeMo Guardrails overview",
    "url": "https://docs.nvidia.com/nemo/guardrails/latest/about/overview.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-018",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "medium",
   "type": "compare",
   "stem": "Which statement BEST contrasts CPU and GPU architectures?",
   "options": [
    "A GPU has fewer but faster cores than a CPU, which is why it wins on highly parallel work",
    "CPU: few powerful cores, big caches, fast serial work; GPU: thousands of simpler cores, parallel throughput",
    "CPU and GPU cores share the same basic design; the GPU simply runs them at a much higher clock speed",
    "In an AI server the GPU replaces the CPU, so the server no longer needs a CPU for any task"
   ],
   "answer": [
    1
   ],
   "explanation": "CPUs are latency-optimized: they spend chip area on control logic and cache so one thread finishes quickly, and can run a few tens of threads at once. GPUs are throughput-optimized: they spend area on many arithmetic units and run thousands of threads, hiding memory latency by switching between them.",
   "whyWrong": {
    "0": "This reverses the two designs. GPUs win on parallel work through many cores and threads, not through fewer, faster cores.",
    "2": "The designs differ fundamentally. GPU clock speeds are typically not higher than CPU clock speeds.",
    "3": "GPUs are accelerators. The CPU still runs the operating system, orchestrates work and offloads the parallel parts to the GPU."
   },
   "lesson": "lessons/L04-1.html#cpu-gpu",
   "source": {
    "label": "CUDA Programming Guide: introduction",
    "url": "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-019",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A team plans to move four workloads to GPUs and expects big speedups for all of them. Which workload is LEAST likely to benefit?",
   "options": [
    "A legacy rule engine stepping one record at a time through chains of dependent if-then branches",
    "Training a convolutional neural network on millions of labelled product images",
    "Joining and aggregating a 500-million-row transaction table with RAPIDS cuDF",
    "Applying the same colour-correction filter independently to every frame of a large video archive"
   ],
   "answer": [
    0
   ],
   "explanation": "GPUs speed up work that can be split into many independent pieces. Serial, branch-heavy code where each step waits for the last cannot fill thousands of GPU threads, so it stays faster on a CPU. The trap is the assumption that GPUs accelerate everything; accelerated computing offloads only the parallel parts.",
   "whyWrong": {
    "1": "This is the classic GPU workload: huge numbers of independent multiply-add operations.",
    "2": "Joins, sorts and aggregations split into many independent pieces, so they map well onto GPU parallelism.",
    "3": "The same operation on many frames is data-parallel, which is exactly what GPUs do best."
   },
   "lesson": "lessons/L04-1.html#acceleration",
   "source": {
    "label": "CUDA Programming Guide: introduction",
    "url": "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-020",
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "An image-classification job on an 8-GPU server shows GPU utilization around 30%. The CPU cores are busy decoding images and the storage link is saturated. Which change is MOST likely to raise training throughput?",
   "options": [
    "Replace the GPUs with a newer generation that has more and faster Tensor Cores",
    "Add NVLink bridges between the eight GPUs so that gradient synchronization between them runs faster",
    "Fix the input pipeline: faster shared storage, GPUDirect Storage, and GPU-side image decoding",
    "Add four more GPUs to the same server to spread the training work more widely"
   ],
   "answer": [
    2
   ],
   "explanation": "Low GPU utilization with busy CPUs and a saturated storage link means the job is input-bound. Sizing hardware for training is about balance: storage, network and CPU must keep the GPUs fed. GPUDirect Storage creates a direct DMA path between storage and GPU memory that avoids a bounce buffer in CPU memory, reducing CPU load and latency.",
   "whyWrong": {
    "0": "The GPUs are already starved of data. Faster GPUs would wait even longer.",
    "1": "GPU-to-GPU communication is not the bottleneck described. The symptoms point to storage and CPU-side data loading.",
    "3": "More GPUs fed by the same saturated pipeline would each get less data, so utilization would fall further."
   },
   "lesson": "lessons/L09-1.html#gds",
   "source": {
    "label": "NVIDIA Magnum IO GPUDirect Storage",
    "url": "https://developer.nvidia.com/gpudirect-storage"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-021",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "An organization will pretrain a large language model across many servers and can make only one area the priority in its hardware budget. Which priority gives the MOST benefit for this workload?",
   "options": [
    "CPUs with the highest single-core clock speed available, even if that means fewer GPUs in each server",
    "As much system RAM per server as possible so the entire dataset fits in host memory",
    "Data-center GPUs with large HBM, NVLink inside each server, and a fast RDMA network between servers",
    "Many consumer graphics cards per server, connected to each other only through PCIe slots"
   ],
   "answer": [
    2
   ],
   "explanation": "Large-model pretraining needs GPU memory capacity and bandwidth to hold model state, a fast scale-up link (NVLink) so GPUs in a server act together, and a fast scale-out network (InfiniBand or Spectrum-X Ethernet with RDMA) so servers act together. Weakness in any of these leaves expensive GPUs idle.",
   "whyWrong": {
    "0": "Pretraining time is dominated by GPU maths and GPU-to-GPU communication. Faster CPU cores barely change it.",
    "1": "Host memory helps data loading a little, but the dataset is streamed during training. GPU memory and interconnect bandwidth limit large-model training.",
    "3": "Consumer cards have smaller memory and lack data-center features such as NVLink switching, so large models scale poorly across them."
   },
   "lesson": "lessons/L07-3.html#scale",
   "source": {
    "label": "NVIDIA blog: NVLink, the scale-up network for AI factories",
    "url": "https://developer.nvidia.com/blog/nvidia-nvlink-the-scale-up-network-for-ai-factories/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-022",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "medium",
   "type": "compare",
   "stem": "A team runs a training job on one 8-GPU HGX server. Which change is an example of SCALING OUT rather than scaling up?",
   "options": [
    "Replacing each GPU with a newer model that has more memory and faster Tensor Cores",
    "Moving to a GB200 NVL72 rack so that 72 GPUs share one large NVLink domain",
    "Using all eight GPUs in the server instead of four, all connected through NVLink",
    "Adding a second 8-GPU server, linked to the first over InfiniBand or Spectrum-X Ethernet"
   ],
   "answer": [
    3
   ],
   "explanation": "Scale-up makes a single system bigger, with GPUs joined by NVLink inside a server or rack-scale domain. Scale-out adds more systems and joins them with a network such as Quantum InfiniBand or Spectrum-X Ethernet. Large clusters use both: NVLink inside, InfiniBand or Ethernet between.",
   "whyWrong": {
    "0": "Making each node more capable is scaling up.",
    "1": "This is scale-up: a bigger NVLink domain makes more GPUs behave like one large accelerator.",
    "2": "Using more GPUs inside the same node and NVLink domain is still scaling up."
   },
   "lesson": "lessons/L07-3.html#scale",
   "source": {
    "label": "NVIDIA blog: NVLink, the scale-up network for AI factories",
    "url": "https://developer.nvidia.com/blog/nvidia-nvlink-the-scale-up-network-for-ai-factories/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-023",
   "domain": "INF",
   "objective": "INF-2",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A company starts with a few dozen DGX systems and expects to grow to several hundred over three years without redesigning its network each time. Which approach does NVIDIA's DGX SuperPOD reference architecture take?",
   "options": [
    "Start with one very large chassis and keep adding GPUs inside it as demand grows",
    "Deploy repeatable scalable units (SUs) of DGX systems, adding SUs to a fabric sized for the goal",
    "Buy every system for the final size on day one, because a SuperPOD cannot be extended",
    "Connect each new server to the existing corporate LAN and let the job scheduler work out placement"
   ],
   "answer": [
    1
   ],
   "explanation": "DGX SuperPOD is built on scalable units so clusters of many sizes can be deployed quickly and extended. The number of systems in one SU depends on the generation: 32 DGX H100, H200 or B200 systems, 8 DGX GB200 systems, or 72 DGX B300 systems in the Quantum-X800 design. Learn the concept, not one fixed number.",
   "whyWrong": {
    "0": "There is no single chassis that grows to hundreds of systems. Growth beyond a node or rack is scale-out.",
    "2": "The whole point of scalable units is that you can deploy in blocks and grow.",
    "3": "A general-purpose LAN does not provide the non-blocking, low-latency compute fabric that multi-node training needs."
   },
   "lesson": "lessons/L11-1.html#superpod",
   "source": {
    "label": "DGX SuperPOD reference architecture (DGX B200): abstract",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/abstract.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-024",
   "domain": "INF",
   "objective": "INF-3",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A data hall was designed for air-cooled racks of about 10 to 15 kW each. The company now plans to install NVIDIA GB200 NVL72 rack-scale systems. Which facility change is MOST critical?",
   "options": [
    "Liquid-cooling infrastructure and much higher power delivery per rack",
    "A lower air-conditioning setpoint so the existing air cooling can absorb the extra heat",
    "Spreading the 72 GPUs across several air-cooled racks to bring down the density per rack",
    "More perforated floor tiles and stronger fans in front of the new rack-scale systems"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA describes GB200 NVL72 as a liquid-cooled, rack-scale design that connects 36 Grace CPUs and 72 Blackwell GPUs in one 72-GPU NVLink domain. Rack-scale AI systems push power density far beyond traditional air-cooled racks, so facilities need liquid cooling and much larger power feeds per rack.",
   "whyWrong": {
    "1": "Colder room air cannot remove heat at the density of a liquid-cooled rack-scale system; the design requires liquid cooling.",
    "2": "GB200 NVL72 is one integrated rack whose 72 GPUs share an NVLink domain through the rack's own NVLink cabling. It cannot be split across racks.",
    "3": "More airflow helps air-cooled racks, but it does not meet the needs of a liquid-cooled rack."
   },
   "lesson": "lessons/L10-1.html#liquid",
   "source": {
    "label": "NVIDIA GB200 NVL72",
    "url": "https://www.nvidia.com/en-us/data-center/gb200-nvl72/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-025",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "medium",
   "type": "trap",
   "stem": "Which statement about power usage effectiveness (PUE) is correct?",
   "options": [
    "IT equipment energy divided by total facility energy, so higher values are better",
    "A PUE of 1.6 means IT equipment uses 1.6 times as much energy as cooling and power distribution",
    "It measures how much useful AI work the GPUs complete for each watt they draw",
    "Total facility energy divided by IT equipment energy; 1.0 is ideal and lower is better"
   ],
   "answer": [
    3
   ],
   "explanation": "PUE = total facility energy / IT equipment energy. A perfect facility where all energy reaches IT equipment scores 1.0. NVIDIA notes PUE is useful but does not measure how productively that IT energy is used, which is why work-per-energy metrics are used alongside it.",
   "whyWrong": {
    "0": "The ratio is inverted. Total facility energy is on top, so PUE is always 1.0 or higher and lower is better.",
    "1": "A PUE of 1.6 means that for every 1 unit of energy reaching IT equipment, another 0.6 unit goes to cooling, power conversion and other overhead.",
    "2": "PUE says nothing about the work done. Measures such as performance per watt or tokens per second per watt describe that."
   },
   "lesson": "lessons/L10-1.html#heat",
   "source": {
    "label": "NVIDIA glossary: energy efficiency",
    "url": "https://www.nvidia.com/en-us/glossary/energy-efficiency/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-026",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "Which situation MOST strongly favors buying on-premises GPU infrastructure over renting GPUs from a cloud provider?",
   "options": [
    "A startup testing three model ideas next month without knowing which one will succeed",
    "GPUs busy around the clock for years, data that must stay on site, and staff to run a data center",
    "A retailer needing ten times its usual inference capacity for just two weeks over the holiday season",
    "A team wanting to try the newest GPU generation before deciding whether to invest in it"
   ],
   "answer": [
    1
   ],
   "explanation": "On-premises makes sense when utilization is high and steady (so owned hardware is cheaper over time), when data gravity or sovereignty keeps data in house, and when the organization can operate the facility. The cloud wins for fast starts, short or spiky demand and experimentation. Many organizations end up hybrid.",
   "whyWrong": {
    "0": "Short, uncertain experiments favor the cloud: no capital outlay and nothing left idle if an idea fails.",
    "2": "A short burst is the classic cloud case: rent capacity for the peak, then release it.",
    "3": "Trying before buying favors the cloud, which offers new generations without procurement delays."
   },
   "lesson": "lessons/L12-4.html#choose",
   "source": {
    "label": "NVIDIA blog: AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-027",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Which are genuine advantages of running AI workloads in a public cloud rather than on premises? Select all that apply.",
   "options": [
    "Elastic capacity that can be added for a burst and released afterwards",
    "Access to new GPU generations without waiting for procurement, delivery and installation",
    "No large up-front capital purchase before the first experiment",
    "A lower total cost than on-premises at every level of utilization",
    "Moving large datasets in and out of the cloud is free and instant, so data location never matters"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "Cloud strengths are speed to start, elasticity and access to the latest hardware without capital expense. Its weak spots are cost at steady high utilization and the time and cost of moving large data. Exam questions often hide the wrong answer behind words like 'always' or 'never'.",
   "whyWrong": {
    "3": "Absolute claims are a common trap. At sustained high utilization, owned infrastructure is often cheaper over its life.",
    "4": "Data transfer takes time and can carry egress charges. Data gravity is a key consideration when choosing where to run AI."
   },
   "lesson": "lessons/L12-4.html#choose",
   "source": {
    "label": "NVIDIA blog: AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-028",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "medium",
   "type": "compare",
   "stem": "A buyer wants GPU servers from its usual hardware vendor rather than NVIDIA DGX systems. What does an 'NVIDIA-Certified System' designation tell the buyer?",
   "options": [
    "NVIDIA has validated that partner configuration for performance, scalability and security",
    "The server is designed, built and supported by NVIDIA itself, in the same way as a DGX system",
    "The server ships with NVIDIA AI Enterprise software licences included at no extra cost",
    "The server is certified only for graphics and virtual-desktop workloads, not for AI"
   ],
   "answer": [
    0
   ],
   "explanation": "The NVIDIA-Certified Systems program tests partner servers with NVIDIA GPUs and networking against a suite of accelerated workloads, checking performance, functionality, scalability and security (including remote management). Data-center systems are tested both as a single node and in a two-node configuration. It lets buyers choose a validated OEM server with confidence.",
   "whyWrong": {
    "1": "Certified Systems come from partners such as server OEMs. DGX is NVIDIA's own system line.",
    "2": "Certification validates the hardware configuration. Software licensing is a separate purchase.",
    "3": "Certification covers AI training and inference, data analytics, HPC and virtual desktops, among others."
   },
   "lesson": "lessons/L07-4.html#certified",
   "source": {
    "label": "NVIDIA-Certified Systems: program overview",
    "url": "https://docs.nvidia.com/certification-programs/latest/nvidia-certified-systems-program-overview.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-029",
   "domain": "INF",
   "objective": "INF-5",
   "secondary": [
    "INF-1"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A 16-node GPU cluster will train on a 200 TB image dataset. Every node must read the same data, and frequent checkpoints must be reloadable by any node after a failure. Where should the dataset and checkpoints live?",
   "options": [
    "Only on each node's local NVMe drives, because local disks are the fastest storage available",
    "On an NFS share exported from the cluster's head node, which every node can already reach",
    "On a high-performance shared file system, such as a parallel file system, mounted by all nodes",
    "In a low-cost archive tier of object storage, read directly by the training job as it runs"
   ],
   "answer": [
    2
   ],
   "explanation": "AI clusters use a storage hierarchy: fast shared storage (often a parallel file system) for active datasets and checkpoints, local NVMe as a read cache, and object or archive storage for long-term data. NVIDIA's DGX SuperPOD designs put a high-performance shared file system on a dedicated storage network.",
   "whyWrong": {
    "0": "Local NVMe is fast and useful as a cache, but it is not shared. A checkpoint on a failed node's disk cannot be read by another node, and 200 TB would have to be copied to every node.",
    "1": "A single head-node share becomes a bottleneck when 16 nodes read at full speed, and the head node is not built to be high-performance storage.",
    "3": "Archive tiers suit long-term retention. They are too slow to feed training directly."
   },
   "lesson": "lessons/L09-1.html#hierarchy",
   "source": {
    "label": "DGX SuperPOD (H200) storage architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-h200/latest/storage-architecture.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-030",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A company will install several 8-GPU DGX systems in an older office-building server room. Apart from power and cooling, which facility check is MOST important before delivery day?",
   "options": [
    "Whether the room has enough desk space for the operators who will manage the systems",
    "Whether the room's Wi-Fi reaches every rack so the servers can join the corporate network",
    "Whether the building's internet link can download all of the training data on the first day",
    "Floor load capacity and the delivery route (doors, lifts), since each DGX weighs over 100 kg"
   ],
   "answer": [
    3
   ],
   "explanation": "Facility requirements go beyond power and cooling: floor load rating, rack space and the physical path for delivery. NVIDIA lists a DGX H100 at about 130 kg and 8 rack units, and newer DGX systems weigh more, so heavy-equipment handling and floor loading must be checked in advance.",
   "whyWrong": {
    "0": "Operators manage the systems remotely; desk space is not a deployment requirement.",
    "1": "Servers connect over wired data-center networks, not Wi-Fi.",
    "2": "Data loading can be planned separately; it does not block installation. A floor that cannot carry the load does."
   },
   "lesson": "lessons/L10-1.html#dgx",
   "source": {
    "label": "DGX SuperPOD data center design (DGX H100): planning",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-031",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "In a new air-cooled GPU row, servers take in air at the front and exhaust hot air at the back. How should the racks be arranged?",
   "options": [
    "All rows facing the same direction, so each row's exhaust blows toward the next row",
    "Rack backs facing the cold aisle so that the server fans can pull cool supply air in from behind",
    "Front-to-front across cold aisles and back-to-back across hot aisles, ideally with containment",
    "Gaps left between racks so that hot exhaust air can flow back around to the front"
   ],
   "answer": [
    2
   ],
   "explanation": "Hot-aisle/cold-aisle layout separates cool supply air from hot exhaust. NVIDIA's DGX data-center design guidance notes that DGX systems always use front-to-rear airflow and that the hot-aisle temperature depends on the supply-air temperature plus the equipment's heat rise. Containment keeps the two air streams apart.",
   "whyWrong": {
    "0": "That sends one row's hot exhaust straight into the next row's intakes, which overheats the equipment.",
    "1": "The servers' airflow runs front to rear; turning them round feeds them hot air.",
    "3": "Gaps let hot exhaust recirculate to the intakes. Blanking panels and containment are used to prevent exactly this."
   },
   "lesson": "lessons/L10-1.html#air-flow",
   "source": {
    "label": "DGX SuperPOD data center design guide (DGX H100), PDF",
    "url": "https://docs.nvidia.com/nvidia-dgx-superpod-data-center-design-dgx-h100.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-032",
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "INF-8"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "In synchronous data-parallel training across 64 nodes, every step waits for the slowest gradient exchange to finish. Which network property matters MOST for this workload?",
   "options": [
    "The highest average throughput over an hour, even if some flows occasionally stall",
    "Consistently low latency and high bandwidth under load, keeping tail latency down",
    "A wide internet link between the cluster and the people who will use the model",
    "Support for the largest possible number of VLANs on each switch in the fabric"
   ],
   "answer": [
    1
   ],
   "explanation": "Collective operations such as all-reduce finish only when the slowest participant finishes, so tail latency drives step time. NVIDIA's AI fabrics (Quantum InfiniBand and Spectrum-X Ethernet) use adaptive routing, telemetry-based congestion control and lossless transport to keep performance predictable under load.",
   "whyWrong": {
    "0": "An average hides the stalls. In synchronous training one slow flow holds back every GPU, so the worst case matters more than the average.",
    "2": "Internet bandwidth is north-south traffic. Gradient exchange is east-west traffic inside the cluster.",
    "3": "VLAN count is about segmentation. It does nothing for the speed of the gradient exchange."
   },
   "lesson": "lessons/L08-1.html#requirements",
   "source": {
    "label": "NVIDIA blog: Optimize large-scale AI workloads with Spectrum-X",
    "url": "https://developer.nvidia.com/blog/optimize-large-scale-ai-workloads-with-nvidia-spectrum-x/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-033",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "medium",
   "type": "compare",
   "stem": "Which traffic in an AI data center is east-west traffic?",
   "options": [
    "GPUs in different servers exchanging gradients during a distributed training job",
    "Users' browsers sending prompts to a chatbot's inference endpoint",
    "A nightly copy of new data arriving from the corporate network into the cluster",
    "An administrator connecting to a node's BMC to power-cycle it"
   ],
   "answer": [
    0
   ],
   "explanation": "East-west traffic flows between servers inside the data center, such as GPU-to-GPU and node-to-storage traffic in a cluster. North-south traffic crosses the data-center boundary, such as user requests and data ingest. AI training generates heavy east-west traffic, which is why it gets its own high-performance compute fabric.",
   "whyWrong": {
    "1": "Traffic entering or leaving the data center from users is north-south.",
    "2": "Data coming in from outside the cluster is north-south traffic.",
    "3": "This is management traffic on the out-of-band network, kept separate from the compute fabric."
   },
   "lesson": "lessons/L08-1.html#fabric",
   "source": {
    "label": "NVIDIA blog: Networking for data centers and the era of AI",
    "url": "https://developer.nvidia.com/blog/networking-for-data-centers-and-the-era-of-ai/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-034",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A network team wants RDMA for GPU traffic but runs an all-Ethernet data center. Which statement about RoCE is correct?",
   "options": [
    "It needs InfiniBand switches, so the team must first add an InfiniBand fabric for RDMA",
    "It is NVIDIA's link for GPU-to-GPU traffic between the GPUs inside a single server",
    "It carries RDMA over Ethernet and performs best on a lossless or congestion-managed network",
    "It sends data through the host kernel's TCP stack, adding CPU copies for compatibility"
   ],
   "answer": [
    2
   ],
   "explanation": "RoCE encapsulates InfiniBand transport in Ethernet packets (RoCEv2 uses UDP/IP so it can be routed). Because RDMA performs best without packet loss, NVIDIA's documentation recommends Priority Flow Control on all endpoints and switches in the path, with ECN for congestion notification. Spectrum-X adds adaptive routing and congestion control on top.",
   "whyWrong": {
    "0": "This is the trap. RoCE exists precisely to run RDMA on Ethernet switches; no InfiniBand fabric is needed.",
    "1": "That describes NVLink. RoCE is a network protocol between servers.",
    "3": "RDMA, including RoCE, moves data directly between application memories and bypasses the CPU and kernel networking stack."
   },
   "lesson": "lessons/L08-2.html#roce",
   "source": {
    "label": "NVIDIA DOCA: RDMA over Converged Ethernet",
    "url": "https://docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-035",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "medium",
   "type": "compare",
   "stem": "What does NVIDIA SHARP (Scalable Hierarchical Aggregation and Reduction Protocol) do in a Quantum InfiniBand fabric?",
   "options": [
    "It encrypts all traffic between nodes in the fabric so that tenants cannot read each other's data",
    "It splits one physical GPU into several isolated instances for different users",
    "It translates InfiniBand packets into Ethernet so that the two fabrics can be mixed",
    "It runs collective operations such as all-reduce inside the switches, cutting network traffic"
   ],
   "answer": [
    3
   ],
   "explanation": "SHARP is NVIDIA's in-network computing technology. Switches aggregate and reduce data as it passes through, so each endpoint does not have to send data multiple times. This speeds up all-reduce and similar collectives used in distributed AI training and HPC.",
   "whyWrong": {
    "0": "SHARP is about computation in the network, not security.",
    "1": "That is Multi-Instance GPU (MIG), a GPU feature.",
    "2": "SHARP does not convert protocols; gateways do that."
   },
   "lesson": "lessons/L08-3.html#quantum",
   "source": {
    "label": "NVIDIA blog: SHARP in-network computing",
    "url": "https://developer.nvidia.com/blog/advancing-performance-with-nvidia-sharp-in-network-computing/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-036",
   "domain": "INF",
   "objective": "INF-9",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A GPU cloud provider runs many tenants' AI jobs at the same time. Its operations team is built around standard Ethernet tooling, and it needs predictable AI performance so one tenant's traffic does not slow another's. Which network option fits BEST?",
   "options": [
    "NVIDIA Spectrum-X Ethernet, with adaptive routing and congestion control for isolation",
    "Off-the-shelf Ethernet switches on default settings, since all Ethernet behaves alike",
    "NVIDIA NVLink Switch, extended across the data hall to connect every tenant's servers",
    "NVIDIA Quantum InfiniBand, because InfiniBand is the only fabric that supports RDMA"
   ],
   "answer": [
    0
   ],
   "explanation": "Spectrum-X is NVIDIA's Ethernet platform built for AI. It pairs Spectrum-X switches with SuperNICs and adds adaptive routing, telemetry-based congestion control and lossless operation, giving consistent performance in multi-tenant AI clouds while keeping standard Ethernet operations. Quantum InfiniBand remains a strong choice for dedicated training clusters.",
   "whyWrong": {
    "1": "Standard Ethernet suffers congestion and run-to-run variation under AI traffic, especially with noisy neighbours. That is the gap Spectrum-X fills.",
    "2": "NVLink is the scale-up fabric within a server or rack-scale domain. Connecting many servers across a data hall is scale-out networking.",
    "3": "InfiniBand is a valid AI fabric, but the reason given is false: RDMA also runs on Ethernet (RoCE). With an Ethernet-based operations model and multi-tenancy, Spectrum-X is the better fit."
   },
   "lesson": "lessons/L08-3.html#spectrum-x",
   "source": {
    "label": "NVIDIA blog: Optimize large-scale AI workloads with Spectrum-X",
    "url": "https://developer.nvidia.com/blog/optimize-large-scale-ai-workloads-with-nvidia-spectrum-x/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-037",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "trap",
   "stem": "Which pairing of NVIDIA interconnect and role is correct?",
   "options": [
    "InfiniBand: GPUs inside one server (scale-up); NVLink: servers across the whole data center (scale-out)",
    "NVLink: GPUs within a server or rack (scale-up); InfiniBand or Spectrum-X: across servers (scale-out)",
    "NVLink-C2C: servers in different racks; NVLink: each CPU to its own system memory",
    "PCIe: preferred GPU-to-GPU link in a DGX system; NVLink: reserved for graphics output"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA describes three tiers: NVLink for scale-up within a rack-scale domain, Quantum InfiniBand and Spectrum-X Ethernet for scale-out across the cluster, and Spectrum-XGS for scale-across between data centers. Look-alike names (NVLink, NVLink-C2C, NVLink Switch, InfiniBand) are common distractors.",
   "whyWrong": {
    "0": "The roles are swapped. NVLink is the GPU-to-GPU scale-up link; InfiniBand is a scale-out network between servers.",
    "2": "NVLink-C2C is a chip-to-chip link inside a superchip (for example Grace to Blackwell). It does not connect racks.",
    "3": "DGX systems use NVLink and NVLink Switch for GPU-to-GPU traffic precisely because PCIe is too slow for it."
   },
   "lesson": "lessons/L08-3.html#three-nets",
   "source": {
    "label": "NVIDIA Networking",
    "url": "https://www.nvidia.com/en-us/networking/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-038",
   "domain": "INF",
   "objective": "INF-10",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A bare-metal GPU cloud provider rents whole servers to tenants, who get root access to the host operating system. The provider still has to enforce its own network policies, storage access and telemetry on those servers in a way tenants cannot tamper with. What should it deploy?",
   "options": [
    "A host-based firewall and telemetry agent installed in each tenant's operating system",
    "Multi-Instance GPU (MIG) on every GPU so that tenants share the GPUs securely",
    "A higher-bandwidth standard network card, without any processor cores of its own",
    "A BlueField DPU per server, running the provider's services on its own isolated Arm cores"
   ],
   "answer": [
    3
   ],
   "explanation": "A BlueField DPU combines a ConnectX network interface with programmable Arm cores and accelerators. It offloads, accelerates and isolates infrastructure services, acting as a 'computer in front of the computer' that the host cannot control. That makes it the standard answer for bare-metal multi-tenancy and zero-trust designs.",
   "whyWrong": {
    "0": "The tenant has root on the host and could disable or alter any agent running there.",
    "1": "MIG partitions GPUs. It does not give the provider a tamper-proof control point for networking and storage.",
    "2": "More bandwidth does not create an isolated place to run the provider's services; a standard NIC has no independent compute for that."
   },
   "lesson": "lessons/L07-4.html#mission",
   "source": {
    "label": "NVIDIA BlueField-3 DPU documentation: introduction",
    "url": "https://networking-docs.nvidia.com/bf3dpu/introduction"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-039",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "trap",
   "stem": "Which statement about the NVIDIA BlueField-3 DPU is correct?",
   "options": [
    "It is a smaller GPU that takes over model training whenever the main GPUs are busy",
    "It pairs a ConnectX NIC with Arm cores and accelerators to offload and isolate infrastructure work",
    "It is a standard network card that only moves packets and cannot run any software of its own at all",
    "It replaces the server's CPU, so a server with a DPU no longer needs a host CPU at all"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA calls the DPU the third pillar of the data center alongside the CPU and GPU. BlueField combines high-speed ConnectX networking, Arm cores and accelerators. It frees host CPU cycles, speeds up software-defined infrastructure and isolates it from the applications. DOCA is the software platform used to program it.",
   "whyWrong": {
    "0": "Wrong layer. A DPU handles data-center infrastructure work; AI computation stays on GPUs.",
    "2": "A DPU's defining feature is its programmable Arm cores, which run services such as networking, storage and security software (programmed with DOCA).",
    "3": "The DPU offloads infrastructure tasks from the CPU; the host CPU still runs the operating system and applications."
   },
   "lesson": "lessons/L07-4.html#bluefield",
   "source": {
    "label": "NVIDIA docs: BlueField DPU introduction",
    "url": "https://docs.nvidia.com/networking/display/initialdpumgmtandprovisioning/introduction"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-040",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An enterprise is deploying DGX GB200 NVL72 racks. It wants one supported NVIDIA software platform that covers cluster provisioning, workload orchestration, telemetry, and automatic detection of and recovery from job and hardware failures. Which product fits?",
   "options": [
    "NVIDIA Mission Control",
    "NVIDIA DCGM on its own",
    "NVIDIA GPU Operator",
    "The NGC catalog"
   ],
   "answer": [
    0
   ],
   "explanation": "Mission Control is NVIDIA's integrated operations platform for AI factories built on DGX B200/B300 and GB200/GB300 NVL72 systems. It includes Base Command Manager for cluster management and provisioning and NVIDIA Run:ai for workload orchestration, plus telemetry and an autonomous recovery engine that restarts jobs and isolates faulty hardware.",
   "whyWrong": {
    "1": "DCGM monitors and diagnoses GPUs. It does not provision clusters, orchestrate workloads or recover jobs.",
    "2": "The GPU Operator installs and manages GPU software on Kubernetes nodes. It is one building block, not a full operations platform.",
    "3": "NGC is where NVIDIA software is published and downloaded. It does not run a cluster."
   },
   "lesson": "lessons/L13-1.html#mission-control",
   "source": {
    "label": "NVIDIA Mission Control documentation",
    "url": "https://docs.nvidia.com/nvidia-mission-control/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-041",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Monitoring an AI cluster covers both infrastructure (resource) monitoring and workload monitoring. Which of these belong to RESOURCE monitoring? Select all that apply.",
   "options": [
    "How long jobs wait in the scheduler queue before they start",
    "Whether a training job's loss is still falling between checkpoints",
    "GPU temperature and power draw on each node",
    "Rack power and cooling status in the data hall",
    "Link errors and congestion on network switch ports"
   ],
   "answer": [
    2,
    3,
    4
   ],
   "explanation": "Resource monitoring watches the health and use of the physical and system resources: GPUs, CPUs, memory, network links, storage, power and cooling. Workload monitoring watches the jobs: queueing, progress, failures and efficiency. Cluster managers such as Base Command Manager collect both, and Mission Control adds facility-level views.",
   "whyWrong": {
    "0": "Queue wait time describes how workloads are flowing through the scheduler, so it is workload monitoring.",
    "1": "Training progress is about the job itself, which is workload monitoring."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "Base Command Manager administrator manual: monitoring",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/monitoring"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-042",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A GPU node has frozen: SSH over the data network times out and the operating system does not respond. The administrator needs to see the console and power-cycle the node remotely. What should they use?",
   "options": [
    "The in-band management network, retrying SSH until the operating system answers again",
    "The InfiniBand compute fabric, because it has the most bandwidth of any network in the cluster",
    "The node's BMC, over the out-of-band management network (web console, IPMI or Redfish)",
    "Slurm, by cancelling the node's jobs so that the node reboots itself automatically"
   ],
   "answer": [
    2
   ],
   "explanation": "Every DGX system has a BMC on a separate out-of-band network. It works even when the host OS is down and offers remote console (KVM), power on/off/cycle and hardware health through a web UI, IPMI or the Redfish API. NVIDIA recommends keeping BMC ports on an isolated, dedicated management network.",
   "whyWrong": {
    "0": "In-band access depends on the operating system, which is the thing that has failed.",
    "1": "The compute fabric carries application traffic between GPUs; it offers no console or power control for a hung node.",
    "3": "The scheduler's agent runs on the frozen operating system, so it cannot act, and cancelling jobs does not reboot a node."
   },
   "lesson": "lessons/L11-1.html#topology",
   "source": {
    "label": "DGX H100/H200 User Guide: using the BMC",
    "url": "https://docs.nvidia.com/dgx/dgxh100-user-guide/bmc.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-043",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "compare",
   "stem": "A company runs two kinds of GPU work: long-running inference microservices that need rolling updates and automatic scaling, and multi-node training batch jobs that wait in a queue with priorities and fair-share. Which pairing of tools is the conventional fit?",
   "options": [
    "Slurm for the inference microservices, because Kubernetes cannot schedule GPUs",
    "Kubernetes for the inference microservices; Slurm for the batch training jobs",
    "Kubernetes for both, because Slurm cannot run multi-node jobs",
    "DCGM for both, since it schedules GPU work across the cluster"
   ],
   "answer": [
    1
   ],
   "explanation": "Kubernetes orchestrates containerized services: it keeps them running, scales them and rolls out updates, which suits inference. Slurm is an HPC workload manager: it queues batch jobs, allocates nodes and applies priorities and fair-share, which suits large training runs. Many AI clusters run both, and tools such as NVIDIA Run:ai add AI-aware scheduling on top of Kubernetes.",
   "whyWrong": {
    "0": "Kubernetes schedules GPUs through the NVIDIA device plugin and GPU Operator, and it is built for long-running services.",
    "2": "Running tightly coupled multi-node batch jobs is exactly what Slurm is known for.",
    "3": "DCGM monitors GPUs; it does not schedule anything."
   },
   "lesson": "lessons/L14-1.html#orch-vs-sched",
   "source": {
    "label": "Base Command Manager administrator manual: workload management",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/workloadmanagement"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-044",
   "domain": "OPS",
   "objective": "OPS-2",
   "secondary": [
    "OPS-4"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "stem": "Five data-science teams share a Kubernetes GPU cluster. GPUs often sit reserved but idle by one team while others queue, notebooks hold whole GPUs for light work, and managers want guaranteed quotas per team with the ability to borrow idle capacity. Which NVIDIA software addresses this?",
   "options": [
    "NVIDIA GPU Operator",
    "NVIDIA DCGM Exporter",
    "Base Command Manager node provisioning",
    "NVIDIA Run:ai"
   ],
   "answer": [
    3
   ],
   "explanation": "The NVIDIA Run:ai scheduler extends Kubernetes with fairness, quota management, over-quota borrowing with preemption, and topology-aware scheduling. GPU fractions let several light workloads share one GPU with enforced memory limits. It is part of NVIDIA AI Enterprise and Mission Control, and NVIDIA has also released it as open source.",
   "whyWrong": {
    "0": "The GPU Operator installs drivers, the device plugin and monitoring on nodes. It does not manage team quotas or fairness.",
    "1": "DCGM Exporter would show that GPUs are idle, but it cannot reallocate them.",
    "2": "Provisioning installs and images nodes. It does not decide which team's pods get GPUs."
   },
   "lesson": "lessons/L14-1.html#runai",
   "source": {
    "label": "NVIDIA Run:ai: how the scheduler works",
    "url": "https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-045",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "scenario",
   "stem": "Researchers on a Slurm-managed DGX cluster want to run NGC containers in their jobs. Security policy forbids giving users root or a privileged container daemon on compute nodes. What do NVIDIA's DGX SuperPOD deployments use?",
   "options": [
    "A Docker daemon on every compute node, with all users added to the docker group",
    "The NVIDIA GPU Operator, installed on each Slurm compute node to run the containers",
    "Enroot for unprivileged containers, with the Pyxis plugin so Slurm jobs launch in a container",
    "Converting every NGC container image into a full virtual machine image before each job is started"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's DGX SuperPOD user guide names two tools: Enroot, a lightweight runtime that runs traditional container images in unprivileged mode, and Pyxis, a Slurm plugin that lets srun launch a job directly into a container (for example an NGC PyTorch image). Base Command Manager installs and configures both.",
   "whyWrong": {
    "0": "Membership of the docker group is effectively root access on the node, which the policy forbids.",
    "1": "The GPU Operator is a Kubernetes operator. It does not add container support to Slurm jobs.",
    "3": "VMs add overhead and complexity and are not how DGX SuperPOD runs containers under Slurm."
   },
   "lesson": "lessons/L14-1.html#enroot-pyxis",
   "source": {
    "label": "DGX SuperPOD User Guide: using containers",
    "url": "https://docs.nvidia.com/dgx-superpod/user-guide-dgx-superpod/latest/containers.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-046",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An operations team wants GPU temperature, power, utilization and error counts from 200 nodes collected continuously into its Prometheus and Grafana dashboards, with history for trend analysis. Which tool fits BEST?",
   "options": [
    "NVIDIA DCGM with DCGM Exporter feeding Prometheus",
    "Running nvidia-smi by hand on each node whenever something looks wrong",
    "The job scheduler's accounting logs on their own",
    "SNMP polling of the rack power distribution units"
   ],
   "answer": [
    0
   ],
   "explanation": "DCGM (Data Center GPU Manager) is NVIDIA's tool for managing and monitoring GPUs at cluster scale: telemetry, health checks, diagnostics and policies. DCGM Exporter publishes those metrics in a format Prometheus can scrape, so they appear in Grafana and other observability tools. It is also part of the GPU Operator stack on Kubernetes.",
   "whyWrong": {
    "1": "nvidia-smi is fine for a quick check on one node, but manual spot checks give no continuous, cluster-wide history.",
    "2": "Scheduler accounting records jobs and allocations; it does not capture GPU temperature, power or hardware errors.",
    "3": "Rack PDUs report power per outlet or rack, not per-GPU temperature, utilization or error counts."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "DCGM documentation: DCGM Exporter",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/gpu-telemetry/dcgm-exporter.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-047",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "OPS-1"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A training job looks healthy because the basic GPU-utilization metric reads close to 100%, yet it runs far slower than benchmarks. Which metric BEST shows how much of each GPU is actually working?",
   "options": [
    "The same basic GPU-utilization percentage, sampled once a second instead of once a minute",
    "GPU memory in use, since a GPU with full memory must be doing a lot of work",
    "DCGM profiling metrics such as SM activity and tensor pipe activity",
    "The node's CPU load average, which reflects how busy the GPUs are kept"
   ],
   "answer": [
    2
   ],
   "explanation": "DCGM's profiling metrics look inside the GPU. SM activity is the fraction of time at least one warp is active on each streaming multiprocessor, averaged across all of them, so a kernel that uses only a fifth of the SMs scores about 20%. Tensor activity shows how busy the Tensor Cores are. NVIDIA notes that SM activity of 0.8 or more is necessary but not sufficient for effective use.",
   "whyWrong": {
    "0": "Basic utilization reports how much of the time a kernel was running, even if that kernel kept only a few SMs busy. Sampling it faster does not fix that.",
    "1": "Frameworks often reserve most of the memory up front. Memory allocated says nothing about how hard the compute units are working.",
    "3": "CPU load can hint at a data-loading bottleneck, but it does not measure GPU work."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "DCGM documentation: profiling metrics",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/profiling.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-048",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Which observations point to a GPU hardware health problem that should trigger draining the node and running diagnostics? Select all that apply.",
   "options": [
    "GPU memory almost full while a large training job runs",
    "Repeated critical XID errors in the driver logs, such as a GPU falling off the bus",
    "Rising NVLink or PCIe error and replay counts",
    "Low power draw on a GPU that has no job running",
    "Uncorrectable (double-bit) ECC memory errors or row-remapping failures"
   ],
   "answer": [
    1,
    2,
    4
   ],
   "explanation": "DCGM health checks watch for exactly these signals: critical XIDs (driver-reported events such as a GPU falling off the bus), memory faults (volatile double-bit ECC errors, pending page retirements, row-remap failures), PCIe and NVLink error rates, and thermal or power violations. NVIDIA's guidance is to drain the node and run DCGM diagnostics when they appear.",
   "whyWrong": {
    "0": "High memory use during a big job is normal; frameworks allocate memory up front.",
    "3": "An idle GPU should draw little power. That is expected, not a fault."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "DCGM documentation: health monitoring",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/health-monitoring.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-049",
   "domain": "OPS",
   "objective": "OPS-4",
   "secondary": [
    "OPS-2"
   ],
   "difficulty": "hard",
   "type": "trap",
   "stem": "A university's Kubernetes cluster has GPUs shared by dozens of students running small, bursty notebook experiments. Isolation between students is not required; the goal is to fit as many notebooks as possible on each GPU. An engineer insists MIG is always the best way to share a GPU. What is the BEST choice here?",
   "options": [
    "MIG on every GPU, because MIG is always the best way to share a GPU",
    "GPU time-slicing via the GPU Operator, accepting no memory or fault isolation",
    "One full GPU per notebook, so that no student can ever slow down another",
    "NVIDIA vGPU, with a separate virtual machine created for every student"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's GPU Operator documentation describes time-slicing as oversubscription: a GPU is advertised as several replicas and the workloads interleave. Unlike MIG there is no memory or fault isolation, but for many light workloads that is acceptable and lets more users share. Choose MIG when you need guaranteed, isolated slices; choose time-slicing when you need maximum sharing.",
   "whyWrong": {
    "0": "'Always' is the trap. MIG gives hardware isolation with a fixed number of instances per GPU and needs MIG-capable GPUs; here isolation is not needed and the goal is many lightweight users.",
    "2": "This wastes GPUs on light, bursty work, which is the opposite of the goal.",
    "3": "vGPU virtualizes GPUs for VMs on a hypervisor. The students run containers on Kubernetes, so adding a VM per student adds cost and complexity without need."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "GPU Operator: time-slicing GPUs in Kubernetes",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M1-050",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "medium",
   "type": "compare",
   "stem": "In an NVIDIA vGPU deployment on a hypervisor such as VMware vSphere, which statement places the software components correctly?",
   "options": [
    "Virtual GPU Manager inside each VM; the hypervisor host needs no NVIDIA software at all",
    "Guest driver only; no license is needed for full vGPU features in the VMs",
    "MIG is required, so only MIG-capable GPUs can be shared between VMs with vGPU",
    "Virtual GPU Manager on the hypervisor host; guest driver and a license in each VM"
   ],
   "answer": [
    3
   ],
   "explanation": "The Virtual GPU Manager (formerly the vGPU host driver) runs on the hypervisor and lets several VMs share one or more physical GPUs. Each VM installs a matching guest driver and checks out a license. For AI compute, vGPU for Compute is licensed as part of NVIDIA AI Enterprise.",
   "whyWrong": {
    "0": "This is reversed. The Virtual GPU Manager is installed on the hypervisor so it can present virtual GPUs to the VMs.",
    "1": "NVIDIA vGPU is licensed. Guest VMs must obtain a license to run at full capability.",
    "2": "vGPU supports time-sliced profiles on GPUs without MIG. MIG-backed vGPU is an option on GPUs that support it."
   },
   "lesson": "lessons/L05-1.html#vgpu-arch",
   "source": {
    "label": "NVIDIA vGPU: VMware vSphere deployment guide",
    "url": "https://docs.nvidia.com/vgpu/deployment/vmware/latest/vgpu-config.html"
   },
   "verified": "2026-12-04"
  }
 ]
};
