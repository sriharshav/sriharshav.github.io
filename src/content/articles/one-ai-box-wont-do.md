---
title: "One AI Box Won’t Do: Physical AI Compute That Outlives the Hardware"
description: "The chips will keep changing. The platform has to outlast them."
date: 2027-01-01
---

Industrial robots used to replay the same motion thousands of times a day. That is changing quickly. Cells now pick mixed parts out of a bin, take a spoken instruction from an operator, and absorb a new product variant without a week of reprogramming, because they run models that perceive and decide. Every one of those models needs compute, and choosing that compute turns out to be one of the easiest places for a robotics program to go wrong.

The scale makes the stakes plain. Factories installed a record [603,307 industrial robots in 2025](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf), and the IFR expects 806,000 a year by 2029. Robotics is now the [fastest-growing destination for edge silicon](https://futurumgroup.com/press-release/robotics-leads-at-9-9-cagr-as-the-278b-edge-silicon-market-charts-a-destination-driven-path-to-340b/), and Deloitte’s 2026 survey, [summarized by TechTarget](https://www.techtarget.com/ai/tip/Infrastructure-requirements-for-physical-AI-systems), found 58% of companies already using physical AI, with cost named as the biggest barrier. Whatever compute goes into the first cell tends to be copied into every cell after it.

A familiar story goes like this. A team buys one of the new compact AI computers with 128 GB of memory. In the lab it is excellent. Large foundation models load without fuss, and fine-tuning finishes overnight. Then the same box is moved to the robot cell, and the perception loop starts falling behind the cameras.

The opposite story is just as common. A team puts a workstation GPU at the cell, and every frame arrives on time, until someone tries to fine-tune a 70B model on it and runs out of memory within minutes.

Neither team bought bad hardware. They bought good hardware for the wrong job, and in a year when memory shortages pushed high-memory AI computers up by nearly 75%, that mistake costs twice, in performance and on the invoice.

In practice the answer is several machines, each sitting where its job is. A fast, rugged computer goes next to the robot and a high-memory one stays in the lab, while cloud or on-premise capacity keeps deployed models current and simulation feeds and tests everything in between.

Underneath sits a harder problem. The hardware now changes faster than the robot products built on it. New chips appear every few months, memory prices move with the market, and a part qualified this year can be discontinued long before the cell it sits in is retired. A cell is expected to run for ten years, and the compute inside it may be replaced three times in that span. The design task is therefore less about choosing the best box and more about building a platform that takes each new generation of hardware in its stride and hands the gains to the customer, instead of spending them on requalification.

![Diagram of four compute tiers (the lab, the cloud, the on-premise node and the robot cell) above shared simulation and portable platform layers](./one-ai-box-wont-do/four-tiers.png)

*Figure 1. Four tiers, each sized for its job: explore in the lab, scale in the cloud, train, operate and host agents on site, and infer at the cell. Simulation generates data and tests every release, and a portable platform layer lets the hardware under any tier change without rebuilding the solution.*

## Two jobs that pull in opposite directions

Physical AI asks two different things of a computer. At the cell it has to run models every cycle and never be late. Everywhere else it has to build them, whether that means fine-tuning a foundation model, retraining for one customer’s parts or generating synthetic scenes. Running rewards speed, predictable timing and a machine that survives the factory floor. Building rewards memory. The lab, the cloud and the on-premise node are simply different places to do the building, so each side is worth taking in turn.

## At the cell, speed wins

At the robot cell, one number matters more than any other: how quickly and how consistently the machine returns an answer inside the frame budget. Most perception and policy models run at around 30 Hz, which leaves roughly 33 milliseconds per frame. Inside that window memory bandwidth sets the pace, because every inference has to stream the model’s weights through the GPU. Bandwidth drives cost as well. At theCUBE’s [Robotics & AI Infra Leaders event](https://siliconangle.com/2026/07/31/physical-ai-infrastructure-roboticsaiinfraleaders/), one speaker framed inference in tokens per dollar and tokens per watt, and both figures trace back to how fast memory can be read.

This is where a discrete GPU earns its keep. The NVIDIA RTX PRO 4000 Blackwell has 24 GB of GDDR7 running at 672 GB/s, about two and a half times the bandwidth of the compact unified-memory machines. In a rugged x86 industrial PC it is very hard to beat. Most cell software, drivers and robot programming tools already run on x86, and a rack chassis with filtered airflow simply suits a factory floor better than a desktop box does.

Why 24 GB? It is what the most capable single-slot, 140 W card in NVIDIA’s [professional line](https://www.nvidia.com/en-us/design-visualization/desktop-graphics/) carries, and that is roughly what a compact industrial chassis can power and cool. NVIDIA treats the size as a standard unit in its own products, since the RTX PRO 6000 Server Edition can be [split into four isolated 24 GB instances](https://blogs.nvidia.com/blog/rtx-pro-6000-blackwell-server-edition). It is also commercially the safer size, far less exposed to the DRAM shortage than 128 or 192 GB systems. Whether it is enough depends on what actually runs at the cell, and for today’s workloads it is, with room to spare.

- Object detection (YOLO-class) to find parts in the bin: about 0.5 to 2 GB
- Instance segmentation to outline each part for grasping: about 1 to 4 GB
- A grasp or pick-point network: about 0.5 to 2 GB
- A vision foundation encoder (ViT-L class) for new parts: about 1 to 2 GB
- A 7B vision-language-action policy: about 10 GB at 8-bit or 7 GB at 4-bit, as measured in the [OpenVLA paper](https://arxiv.org/abs/2406.09246)
- A local 7 to 8B language model at 4-bit: about 5 GB for the weights, or [about 7 GB](https://llmhardware.io/guides/llama-3.1-hardware-requirements) with context and overhead

These are typical figures for optimized inference. A full vision stack plus a 7B policy lands somewhere between 10 and 20 GB. A 30B-class model needs about 19 GB at 4-bit on its own, so it rarely fits beside the vision stack, and that size belongs off the cell anyway.

Language models are now reaching the cell as well, in operator assistants and task-planning agents. A 7 to 8B model fits beside the vision stack, but while it is generating text it competes with vision for bandwidth and can make frame timing jittery. Language can almost always wait a second or two, so vision gets the GPU first. The language model runs on whatever is left, moves to the on-premise node, or gets its own single-slot card once the load becomes constant.

![Bar chart of GPU memory: a picking stack plus a 7B policy needs about 15 GB and fits a 24 GB card; a 30B-class agent serving eight sessions needs about 44 GB and does not](./one-ai-box-wont-do/memory-fit.png)

*Figure 2. A full picking stack and a 7B policy need about 15 GB, well inside the cell’s 24 GB card. An agent serving eight parallel sessions on a 30B-class model needs about 44 GB before runtime buffers, which is why agents belong on the on-premise node.*

## In the lab, memory wins

The lab turns the priorities around. The machine to beat there is an NVIDIA GB10 system, either the DGX Spark or one of the OEM versions built on the same chip. All 128 GB of its unified memory is available to the GPU, which changes what a small team can do on a desk. A single unit holds models of around 200 billion parameters and turns QLoRA fine-tuning of a 70B model into an overnight job, where a 24 GB card would spill into system memory and crawl. Two units can be linked for models of around 400 billion parameters, and work started on the desk moves cleanly to a data center later.

The catch is price. The DGX Spark launched at $3,999, [rose to $4,699 in February 2026](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) and [reached $6,950 in October](https://www.theregister.com/a/5300622), nearly 75% more in a year, as [DRAM and storage costs soared](https://notebookcheck.net/nvidia-gb10-powered-dgx-spark-with-128-gb-lpddr5x-memory-gets-700-price-hike.1236870.0.html). Lab hardware also ages faster than edge hardware. A two to three year plan, with rented cloud GPUs for the peaks, avoids buying too much at shortage prices.

## The trade in one picture

Reduced to one line, the edge machine has a little memory that is very fast, and the lab machine has a lot of memory that is only moderately fast.

![Scatter chart of memory capacity against bandwidth: unified-memory machines are large and moderately fast, discrete GPUs are smaller and mostly faster](./one-ai-box-wont-do/capacity-vs-bandwidth.png)

*Figure 3. Bandwidth sets inference speed; capacity sets which models fit. Unified-memory boxes cluster at the left whatever the brand, discrete cards run along the bottom, and Apple sits apart. Vendor-published peak specs, late 2026.*

The platform matters as much as the chip. The edge machine runs x86, where robot programming and simulation tools are at home. GB10 runs Arm with NVIDIA’s DGX OS, where the [AI tooling](https://developer.nvidia.com/blog/how-nvidia-dgx-sparks-performance-enables-intensive-ai-tasks) is strong but much of the robotics toolchain is still catching up.

The wider market follows the same pattern. Every GB10 box shares one chip and one 273 GB/s ceiling, so choosing between them comes down to chassis, support and price, and discrete cards remain the only option that drops straight into a standard industrial PC.

## Keeping models current, in the cloud or on site

Exploring new models and keeping deployed ones current are different jobs, and the second rarely belongs in the lab. A production cell needs retraining as new parts, new lighting and new failure cases turn up, and that work is best done close to the data.

When a solution ships to many sites with many part variants, the cloud is the natural home for it. Elastic capacity absorbs the peaks, runs the large training and simulation jobs, and gives a single place to manage models across the fleet.

Many robotics solutions do not look like that. Some cells do one narrow, demanding job for one customer, with small but frequent retraining. Others sit behind data residency rules, IP restrictions or unreliable connectivity, and some customers will not allow production images to leave the site at all. When retraining is steady, a fixed on-premise asset can also cost less than a metered cloud bill.

For these customers an on-premise node fills the gap. It is purpose-built rather than general-purpose, training and validating the models that run in that site’s cells, on that site’s data, while staying connected to the cloud under agreed rules. One profile fine-tunes and checks edge models, and another acts as the gateway for AI operations, rolling new versions out to cells and sending approved data back. A compact GB10-class system suits a small site. A larger one might use an RTX PRO 6000 Server Edition [split into 24 GB slices](https://blogs.nvidia.com/blog/rtx-pro-6000-blackwell-server-edition) that match the cells exactly.

## Simulation closes the loop

Simulation cuts across all four tiers and does two separate jobs. The first is producing data. Real picking data is slow to collect and slower to label, and the rare situations that break a model, such as glare, tangled parts or a crushed box, are the hardest to capture. A simulator can render them on demand with the labels already attached. [NVIDIA, citing Gartner](https://blogs.nvidia.com/blog/build-robots-with-ai), expects synthetic data to grow from about 20% of training data for edge scenarios today to more than 90% by 2030.

The second job is testing the whole system before it reaches a real cell. Simulated cameras feed the actual perception stack, which drives a virtual robot controller running the same programs as the floor. This [software-in-the-loop](https://www.nvidia.com/en-us/use-cases/robotics-simulation) stage catches integration faults that no model benchmark will find, and once the real edge computer joins the chain, timing is proven on the hardware that will ship. A failure seen in the field can then be replayed in the digital twin, covered with synthetic data and fixed before the next release.

Simulation brings its own hardware requirements. Photoreal rendering needs ray-tracing GPUs, and NVIDIA’s [Isaac Sim](https://docs.isaacsim.omniverse.nvidia.com/6.2.0/installation/requirements.html) recommends up to an RTX PRO 6000 Blackwell. Its Arm build is officially supported only on DGX Spark, and much of the wider Omniverse toolchain still requires x86. Interactive work therefore tends to sit on x86 workstations, large data-generation runs go to the cloud, and hardware-in-the-loop rigs sit beside a spare edge computer, which is one more reason the platform needs to be portable.

## Where agents should live

The newest workload is agentic AI, meaning models that plan, call tools and act across systems, whether drafting a pick plan, diagnosing a stopped cell or pulling up a maintenance history. Many industrial customers want this air-gapped, with nothing leaving the site, and it already exists in narrow forms. Cisco ships an [air-gapped appliance](https://blogs.cisco.com/customerexperience/cisco-iq-engineering-sovereignty-in-the-ai-era) with a local small language model, and [XMPro](https://xmpro.com/sovereign-industrial-ai/) runs agentic operations inside the plant.

For robot cells, though, local agents are not ready to run unsupervised, and the limiting factor is reliability rather than speed. Small open models [stumble in multi-step tool use](https://dev.to/dublecc/running-ai-coding-agents-locally-in-2026-what-actually-works-4ogl), and scores depend heavily on the software around the model. One [study](https://arxiv.org/abs/2604.00362) notes that gpt-oss-120b has a published score of 62.4% on a coding benchmark but only 26% on the public leaderboard, and points to a mismatch between the model and the test setup. What works today is bounded autonomy. The agent proposes, a deterministic controller and a person approve, and every action passes through a narrow tool interface that leaves an audit trail.

Agents also load hardware differently from chat. A single agent fans out into many parallel requests, each carrying a long context. In [one test](https://www.youtube.com/watch?v=JLs10oOX6NY) on an M5 Ultra, a serving engine that batched those requests delivered about 5.4 times the throughput of one that queued them. A 30B-class model serving eight 32K-token sessions needs about 44 GB before runtime buffers, nearly twice what the cell’s card holds (Figure 2). Agents therefore belong on the on-premise node, with their models, tools, search index and offline updates kept inside the site, while the cell stays deterministic and exposes tools.

Standards for that tool interface are beginning to appear. Anthropic’s [Model Hardware Standard](https://www.anthropic.com/news/model-hardware-standard-research-preview), now in research preview, gives each device a standard driver with simple read and write commands and a description of how it may be operated safely, such as limits on a robot arm’s speed and angles. It works with any model, and robot makers such as Doosan Robotics are already testing it. The approach suits a deterministic cell, and it suggests that controllers and edge PCs should describe their capabilities and limits in a machine-readable form, especially once Europe’s Machinery Regulation [covers AI-based safety functions](https://thenextweb.com/news/anthropic-model-hardware-standard-mhs-eu-machinery-regulation-2027) from January 2027.

Running agents is also ongoing operational work. OpenAI’s [Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) uses Codex agents to investigate performance regressions in ChatGPT, with engineers reviewing every fix. In three months it found the root cause of more than 600 regressions, and reviewers judged 70% of its diagnoses accurate. For industry, the lesson is that every new model or new box is a change to be measured rather than assumed. None of this needs to wait for better models. Settling now where agents live, which standards devices speak, and how actions are approved and measured lets each improved model be adopted without a redesign.

## The next few years

What runs on these machines is changing as well, and the model mix will shape the timeline more than the chips. Supervised models for detection and grasping are cheap to run but costly to build, since every new part needs new labels. Few-shot models swap much of that labeling for a little more compute per frame. Foundation policies shift the cost into training and testing, while frontier models, bought by the token in the cloud, take on planning and diagnosis rather than control. Inference keeps getting cheaper and labeling does not, so the balance is moving from supervised toward foundation models, and each step raises memory needs. Today 24 GB covers the supervised stack and a 7B policy. Larger policies and on-site agents push the on-premise node toward 96 to 128 GB, and 30B-class policies at the cell are where faster unified memory becomes the right edge choice. Production cells will run all four kinds side by side for years, so the platform has to route each job to the right model and tier instead of betting on one.

Compact unified-memory machines and single-board computers are starting to reach the factory floor, led by safety-critical niches. NVIDIA’s [IGX Thor](https://developer.nvidia.com/blog/nvidia-igx-thor-powers-industrial-medical-and-robotics-edge-ai-applications/) adds a functional safety island and a 10-year lifecycle, and at the [AI Infra Summit’s Physical AI track](https://ctomagazine.com/physical-ai-track-ai-infra-summit/), SiMa.ai showed language and vision models running together in under 10 W. General industrial cells ask for more, including extended temperature ranges, years of availability, long driver support, real-time behavior and compatibility with the existing x86 toolchain.

Until those machines meet every requirement at the right price, the sensible default for a production cell remains a discrete 24 GB card in an industrial x86 PC. Where the chassis allows, the [RTX PRO 4500](https://www.pugetsystems.com/blog/2025/03/19/nvidia-rtx-pro-blackwell-gpus-unveiled-what-you-need-to-know/) steps up to 32 GB, and a second single-slot card can take a language model once that load becomes constant. Jetson AGX Thor has its place where compute travels with the robot or the model outgrows 24 GB, since it [draws 40 to 130 W](https://computingforgeeks.com/jetson-thor-vs-dgx-spark/) and can hold a 30B-class policy on board. A fixed cell, with mains power and a cabinet, is limited by frame time rather than watts, and there the discrete card offers about two and a half times the memory bandwidth.

Buying for the long term has habits that are usually learned the hard way. Low-profile cards keep the 24 GB but drop bandwidth from 672 to 432 GB/s, which gives away most of the advantage. Heat and fit need testing at full load and cabinet temperature before the order goes in. Two or three interchangeable SKUs per role, including a substitute GPU with long-term availability, mean a shortage of one part holds nothing up. And pass-through or indexation clauses in fixed-price contracts stop memory price swings from quietly eating the margin.

Meanwhile, the lab is the place to try what comes next. The unified-memory race is shifting from capacity to bandwidth. AMD’s Medusa Halo, expected around 2027 or 2028 with LPDDR6, [could bring up to 80% more bandwidth](https://www.tomshardware.com/pc-components/cpus/amds-future-medusa-halo-apus-could-use-lpddr6-ram-new-leak-suggests-ryzen-ai-max-500-series-could-have-80-percent-more-memory-bandwidth), and NVIDIA and Apple will respond. A GB10 or AMD Gorgon Halo system lets a team test larger policies and workflows now, so that when industrial-grade unified-memory boards arrive, moving from lab to line is a hardware swap rather than a rewrite.

## Build in the lab, train where the data lives, run at the edge

This split reflects how Physical AI actually gets built. Large models are explored on high-memory machines in the lab and then distilled or quantized into lean ones that run quickly beside the robot. They are proven in simulation before each release and kept current in the cloud or on site, depending on volume, product mix and where the data is allowed to go.

Predicting which chip will win is a losing game. What pays off is a product whose software outlives any single box, whose bill of materials has a second source, and whose commercial terms can absorb a memory market that may stay volatile for some time. Done well, each new generation of silicon becomes a gain in capability and cost for the customer instead of another requalification bill.

*The views expressed here are the author’s own and do not represent any employer. Product names are used for illustration only, and no vendor endorsement is implied.*
