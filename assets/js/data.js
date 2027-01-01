/* ------------------------------------------------------------------
   SITE CONTENT
   This is the only file you need to edit to add or change entries.

   Each entry:
     id       - unique slug; becomes the URL: entry.html?id=<slug>
     kind     - "experience" or "project"
     title    - headline
     org      - organization / venue
     date     - date range shown next to the title
     image    - path to the card image, e.g. "images/pacbot.jpg"
                (leave "" and a clean placeholder is drawn instead)
     blurb    - one or two sentences shown on the front page
     tags     - short list of tools / topics
     links    - [{ label, href }] shown on the detail page
     overview - paragraph(s) at the top of the detail page (array)
     details  - [{ heading, points: [] }] sections on the detail page
     gallery  - extra images on the detail page:
                [{ src: "images/foo.jpg", caption: "..." }]
     documents- papers / reports shown as a cover card with an inline
                preview: [{ kicker, title, authors, venue, href, cover,
                            pages }] — put the PDF in /docs and a cover
                image (page 1) in /images
   ------------------------------------------------------------------ */

const SITE = {
  name: "Tianyu Lu",
  eyebrow: "TAMS · University of North Texas · Class of 2027",
  tagline:
    "I study how robots share work and how computers interpret camera images. I also build drones and record podcasts about engineering failures and self-driving cars.",
  description:
    "Tianyu Lu — student at the Texas Academy of Mathematics and Science, University of North Texas. Research in multi-robot scheduling, computer vision and machine learning, plus drone hardware and aerodynamics.",
  location: "Denton, TX",
  school: "TAMS, University of North Texas",
  email: "andylutianyu@gmail.com",
  github: "",
  resume: "docs/TianyuLuResume.pdf?v=20261231",
  about: [
    "I’m a student at the Texas Academy of Mathematics and Science (TAMS), a residential early-college program at the University of North Texas. I completed grades 9 and 10 at Jasper High School in Plano, joined TAMS in August 2025 and expect to graduate in May 2027.",
    "As founder and president of Jasper’s first physics club, I recruited more than 60 members and coached our team to second place in PhysicsBowl Division 1, Region 11 (Texas). At TAMS, I head Mu Alpha Theta’s Physics Competition Committee. I lead weekly mechanics sessions and compiled a bank of past F=ma problems for students to practice on their own.",
    "I founded my Himalaya audio channel in 2018, starting with recitations and English dubbing. Since late 2025, I’ve written, hosted and produced 26 episodes across two series, 17 for Engineering Insights and 9 for Self-Driving Beginner’s Journal. The channel has over 17,000 plays across all recordings.",
    "As a math tutor at Stephens Elementary School, I work with about 20 fourth and fifth graders in small groups each week. I organized MathFun, a workshop where students solve math problems through games. At Jasper, I volunteered with the National Honor Society, tutoring Algebra 1 and Geometry and preparing chemistry lab equipment.",
    "In grades 9 and 10, I ran park concessions with the Alliance of Youth Leaders in the United States (AYLUS). Our division raised about $4,000 for Children’s Health. I also packed books for communities in Africa and prepared meals with Feed My Starving Children.",
    "I’ve been a co-captain and starting point guard for TAMS basketball since grade 11. I lead two teams during games and help organize practices. I competed in the UNT Open Basketball Tournament. I’ve trained independently through lifting and running since 2023. I also competed in local contract bridge tournaments from 2014 to 2023."
  ],
  skills: [
    {
      "heading": "Programming and web",
      "items": "Python, C++, Java, JavaScript, HTML and CSS"
    },
    {
      "heading": "Robotics",
      "items": "Multi-robot simulation and task scheduling with ROS 2, Gazebo and Open-RMF"
    },
    {
      "heading": "Machine learning",
      "items": "Reinforcement learning (PPO), object detection (MMDetection) and LSTM evaluation"
    },
    {
      "heading": "Drone hardware",
      "items": "Motor wiring, radio receiver setup, flight controller tuning and 3D printing"
    },
    {
      "heading": "Aerodynamics",
      "items": "ANSYS Fluent, mesh refinement, turbulence modeling and lift-to-drag analysis"
    },
    {
      "heading": "Communication",
      "items": "Technical writing, poster presentations, podcast scripting and audio production"
    }
  ],
  honors: [
    "University of North Texas Undergraduate Research Fellowship · Grade 12",
    "USA Mathematical Olympiad (USAMO) qualifier, AIME personal best of 12/15 · Grade 11",
    "AMC 10 Distinguished Honor Roll (top 1%) and AMC 12 Distinction (top 5%) · Grades 10–11",
    "USA Physics Olympiad (USAPhO) qualifier through F=ma · Grade 10",
    "PhysicsBowl, second-place team in Division 1, Region 11 (Texas) · Grade 10",
    "Best Science Education Award (team), UT Dallas STEM Bridge Summer Research Camp · Grade 11",
    "Plano ISD Superintendent’s Scholar Award · Grade 10"
  ]
};

const ENTRIES = [
  /* ----------------------------- EXPERIENCE ----------------------------- */
  {
    id: "yang-lab",
    date: "Grades 11–12",
    kind: "experience",
    title: "UAV-Assisted UGV Task Dispatching",
    role: "Student Researcher & First Author",
    org: "Prof. Qing Yang’s Lab, UNT",
    image: "images/yang-lab-results.svg",
    imageFit: "contain",
    blurb:
      "I built an airport simulation to compare six ways to assign tasks from a simulated drone to three ground robots. With my attention-enhanced scheduler, the robots completed 20 tasks in 16% less time on average than with standard PPO. My first-author paper on this work was presented at IEEE AIoT 2026.",
    tags: [
      "Attn-PPO",
      "ROS 2",
      "Open-RMF",
      "Gazebo",
      "Stable-Baselines3",
      "Python",
      "C++"
    ],
    links: [],
    overview: [
      "I work in Prof. Qing Yang's lab at the University of North Texas. My research asks how a fleet should assign newly discovered tasks when every choice changes future robot queues, travel distance, and mission completion time.",
      "I used the end-to-end experimental stack in ROS 2, Gazebo, and Open-RMF: a simulated UAV discovers red-cube targets, a learned policy assigns each task to one of three delivery robots, RMF executes the navigation request, and completion-monitoring and recorder nodes close the loop. The same interfaces let me compare learned policies with deterministic baselines without changing the robot-execution layer.",
      "The current aggregated evaluation batch shows a meaningful trade-off. Attn-PPO reached the shortest mean mission time and lowest queue-count variance, while greedy scheduling retained lower local waiting time and movement distance. I therefore treat attention as a fleet-level scheduling improvement in this configuration, not as a universal winner on every objective."
    ],
    details: [
      {
        heading: "End-to-end system engineering",
        points: [
          "Orchestrated the airport-terminal experiment with a single launch pipeline that starts the RMF/Gazebo scene, task monitor, custom RMF task server, selected dispatcher, red-cube targets, UAV task-notification process, and CSV recorder in a controlled sequence.",
          "Defined the ROS 2 dispatch loop: /task_monitor/start announces a target; the dispatcher combines that queue with /fleet_states; /submit_single_nav_task sends the selected robot and waypoint to the RMF adapter; and /custom_task_completion returns the outcome to the policy and recorder.",
          "Implemented task completion around physical execution rather than a synthetic timeout. The monitor tracks deliveryRobot positions, confirms arrival and dwell near the target, submits the RMF completion event, and removes the corresponding Gazebo entity.",
          "Kept decision logic replaceable: PPO, Attn-PPO, A2C, DQN, greedy, and round-robin dispatchers all use the same task source, RMF execution path, completion monitor, and data recorder."
        ]
      },
      {
        heading: "Attention-enhanced PPO",
        points: [
          "Formulated dispatching as a 63-feature observation: 3 × 7 robot features, 8 × 3 pending-task features, 9 global workload features, and 3 × 3 estimated start times. Four discrete actions select one of three UGVs or wait.",
          "Converted the flat state into 12 entities—one global token, three robot tokens, and eight task tokens—and masked inactive task slots before attention. The encoder uses 64-dimensional embeddings, four self-attention heads, a residual connection with layer normalization, and a 128-dimensional output shared by PPO's policy and value functions.",
          "Kept PPO's optimizer, reward, action space, and RMF interface fixed. The reward combines valid assignment, task waiting, travel distance, nonlinear queue congestion, completion, and estimated-makespan improvement.",
          "Trained through Stable-Baselines3 with a 3 × 10⁻⁴ learning rate, 2,048-step rollouts, batch size 64, discount factor 0.95, and masked attention over the varying pending-task set."
        ]
      },
      {
        heading: "Experimental design and instrumentation",
        points: [
          "Evaluated three delivery robots on 20 spatially distributed red-cube tasks in the Open-RMF airport-terminal map. The task-discovery layer releases a task every 20 seconds; up to eight pending tasks are visible to the policy.",
          "Recorded end-to-end experiment time, completion rate, average waiting time, total and per-robot movement distance, task counts, idle ratios, and active-task count from the same ROS 2 topics for every dispatcher.",
          "Built batch-test scripts for learned and heuristic policies and an analysis pipeline that extracts run-level metrics, computes mean and standard deviation, derives queue-count variance, and produces comparison figures.",
          "Used CPU inference on a one-second dispatch cycle; the attention encoder processes only 12 tokens, keeping policy inference small relative to RMF navigation time."
        ]
      },
      {
        heading: "Current results",
        points: [
          "Across the current aggregated RMF evaluation batch, Attn-PPO recorded 633.14 ± 12.68 s mean completion time and 0.76 ± 0.65 queue-count variance—the best fleet-level values among the six evaluated dispatchers.",
          "Compared with the standard PPO model using the same 63 inputs (PPO-MLP-63D), Attn-PPO reduced mean completion time from 753.64 s to 633.14 s (16.0%) and queue-count variance from 2.22 to 0.76 (65.8%). Mean completion time was also 16.7% lower than for A2C, 33.5% lower than for greedy scheduling, and 46.9% lower than for round-robin scheduling.",
          "The result is multi-objective rather than uniformly dominant: greedy achieved the lowest mean waiting time (291.16 s) and per-robot movement distance (177.34 m), while Attn-PPO used 357.26 s and 189.14 m. Attention performed best when the objective emphasized overall mission completion and balanced robot queues.",
          "The strongest conclusion is bounded to this simulation configuration and the available logged runs, which do not identify matched independent training seeds. The study currently uses one map, three UGVs, a fixed task pool, and UAV-assisted task discovery; feature-aligned ablations, matched seeds, additional layouts, higher arrival rates, and physical-robot transfer remain future work."
        ]
      },
      {
        heading: "Research communication",
        points: [
          "Prepared the project as a first-author manuscript covering the ROS 2/RMF architecture, MDP, attention encoder, controlled baselines, ablations, experimental trade-offs, and limitations.",
          "We submitted the manuscript on August 1, 2026. IEEE AIoT accepted it on October 16, and the paper was presented at the conference in December.",
          "Extended the original logistics formulation toward search-and-rescue scenarios, where aerial sensing supplies target locations and ground robots perform the response."
        ]
      }
    ],
    documents: [
      {
        kicker: "Manuscript",
        title:
          "Attention-Enhanced PPO for UGV Task Dispatching in UAV-Assisted Open-RMF Logistics",
        authors: "Tianyu Lu (first author)",
        venue:
          "Presented at the 2026 IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT).",
        summary:
          "Presents the complete ROS 2/Open-RMF pipeline, 63-dimensional dispatching MDP, masked 12-token attention encoder, and a shared-pipeline comparison with PPO, A2C, DQN, greedy, and round-robin scheduling.",
        href: "docs/Attn_PPO_Paper_Draft (1).pdf",
        acceptance: {
          label: "IEEE AIoT accepted papers · #60",
          href: "https://ieee-aiot.org/2026/accepted-papers.php"
        }
      }
    ],
    figuresHeading: "System and evidence",
    figures: [
      {
        src: "images/yang-lab-results.svg",
        wide: true,
        alt: "Comparison of mean mission completion time for Attn-PPO, PPO, A2C, greedy, round-robin, and DQN, with a summary of waiting time, movement distance, and queue variance.",
        caption:
          "Current aggregated RMF evaluation batch. Lower is better for every metric; error bars show standard deviation where reported.",
        text: [
          "Attn-PPO is strongest on the two fleet-level objectives emphasized in this study: total completion time and workload balance. Its mean completion time is 16.0% below PPO's, and its queue-count variance is 65.8% lower.",
          "Greedy remains an important baseline: it minimizes immediate waiting and travel in this map, but its mean mission completion time is longer. The comparison is evidence of an objective trade-off, not a claim that one policy dominates every metric."
        ]
      }
    ],     
    gallery: []
  },
  {
    id: "autonomous-perception",
    date: "Grades 11–12",
    kind: "experience",
    title: "Computer Vision and Machine Learning",
    role: "Research Assistant",
    org: "University of North Texas",
    image: "images/perception-order.svg",
    imageAlt: "Late-training loss fell by 21.9% for Mamba-VL and 9.1% for GiT, with little change for DeepSeek-VL2-Tiny.",
    imageFit: "contain",
    blurb:
      "I compared six learning curves for three models trained on 20,000 COCO images. Giving vertical position before height reduced late-stage training loss for horizontal position by 21.9% for Mamba-VL, 9.1% for GiT and less than 0.01% for DeepSeek-VL2-Tiny.",
    tags: ["Computer vision", "COCO", "Autoregressive models", "MMDetection", "Multi-task learning"],
    overview: [
      "A model sees a street photo and knows it’s looking for a car. We give it the height and vertical position of the box around the car. If we swap those two clues, does the model get better at predicting the box’s horizontal position?",
      "At UNT, I plotted and compared learning curves for three vision models trained on the same 20,000 COCO images. When vertical position came before height, late-stage training loss for horizontal position fell by 21.9% for Mamba-VL and 9.1% for GiT. For DeepSeek-VL2-Tiny, the reduction was less than 0.01%.",
      "I contributed a side-by-side comparison of six learning curves to our team’s draft manuscript. Pairing the two input orders for each model showed how its sensitivity to order changed during training."
    ],
    orderStudy: {
      source: "When Equivalent Information Is Not Equally Learnable: Order Sensitivity in Autoregressive Models",
      models: [
        { name: "Mamba-VL", heightFirst: "0.293108", verticalFirst: "0.228920", window: "480,000–500,000", digits: 2 },
        { name: "GiT", heightFirst: "0.137338", verticalFirst: "0.124901", window: "180,000–200,000", digits: 2 },
        { name: "DeepSeek-VL2-Tiny", heightFirst: "4.591993", verticalFirst: "4.591548", window: "48,496–50,496", digits: 4 }
      ]
    },
    details: [
      {
        heading: "What the learning curves show",
        points: [
          "The models received the same image and correct labels in both orders. Each model predicted horizontal position last. Swapping the labels changed the sequence without giving the model any new information.",
          "The result depended on when we measured it. In one separate Mamba-VL comparison, height first gave a lower loss after 200,000 updates. After 300,000 updates, vertical position first gave a lower loss.",
          "These measurements describe how well each model fit one coordinate during training. They do not establish an improvement in vehicle detection on new images."
        ]
      },
      {
        heading: "Related work at UNT",
        points: [
          "I helped build an MMDetection pipeline that used occupancy modeling to locate nearby vehicles. I compared detection stability and system complexity with one camera view and with six.",
          "In a separate multi-task vision study, I analyzed training logs and visualized how GiT routed tasks such as detection and segmentation between two expert networks. Increasing the separation between their features did not consistently improve accuracy."
        ]
      }
    ],
    figures: [
      {
        src: "images/gitbev.png",
        alt: "Six street-level camera views with vehicle detections alongside an overhead representation of the scene.",
        caption: "Six views of a street scene and the corresponding overhead view from the vehicle perception project."
      }
    ],
    gallery: []
  },
  {
    id: "stem-bridge",
    date: "Grade 11",
    kind: "experience",
    layout: "stem-rich",
    title: "Wind-Turbine Condition Monitoring",
    role: "Team Researcher & Presenter",
    org: "STEM Bridge Summer Research Camp, UT Dallas",
    image: "images/utdwind.png",
    imageFit: "contain",
    blurb:
      "I tested an LSTM model for mild, medium and severe generator winding faults. Validation accuracy fell from 100% on clean signals to 46% at a signal-to-noise ratio of 10. I presented our team’s poster, and we won the Best Science Education Award.",
    tags: ["LSTM", "GRU", "2D CNN", "DWT", "Python"],
    links: [
      {
        label: "Yan, Senemmar, and Zhang, ASME J. Mech. Des. 2025",
        href: "https://doi.org/10.1115/1.4067056"
      }
    ],
    overview: [
      "Team project at the UT Dallas STEM Bridge camp: Machine Learning-Enabled Condition Monitoring of Wind Turbines Using High-Resolution Electrical Signals (UTD-011). I worked on it with Amanda Yin, Christopher Huang, Emily Yin, and Irene Liu. Advisor: Dr. Jie Zhang. Graduate assistants: Jingyi Yan and Fazlur Rahman Bin Karim.",
      "We learned the turbine, then Python visualization, then a condition monitor that reads the generator windings. The team received the program's Best Science Education Award.",
      "The models follow the DOES Lab benchmark for inter-turn short-circuit faults. Each window of three-phase current, plus level-1 discrete Meyer wavelet coefficients, is labeled green (healthy or mild), yellow (moderate, still running), or red (severe)."
    ],
    details: [
      {
        heading: "Problem",
        points: [
          "Maintenance is about 38% of wind-turbine spending, and the generator accounts for about 17% of failures. The camp goal was a low-cost monitor that flags winding faults early enough to cut downtime.",
          "A plant already watches the gearbox (vibration, oil temperature, particle count), the generator (temperature, vibration, insulation resistance, SCADA), the blades, the shaft and bearings, and the tower. We used current from the windings, the electrical measurement the generator already produces."
        ]
      },
      {
        heading: "Signals and features",
        points: [
          "Each fault file is a simulated stator record from 0.05 s to 80 s, sampled every 0.25 ms, with columns for time, phase currents A/B/C, and the matching discrete-Meyer (dmey) level-1 approximation coefficients.",
          "Filenames encode the faulted phase, a resistance parameter R, and a fault-winding ratio fwr. The lab scenario table maps each pair onto green, yellow, or red. A higher fault resistance is a milder short, so two files with the same winding ratio can sit in different classes.",
          "We also plotted a year of 10-minute SCADA from Kelmarsh turbine 1 (2020, about 52,700 rows: wind speed, power, energy export, and lost production) to learn the operating data before moving to the high-rate current records.",
          "A discrete wavelet transform places each frequency in time, which fits a non-stationary current. The approximation coefficients carry the slow trend; the detail coefficients carry short transients."
        ]
      },
      {
        heading: "How a window becomes a label",
        points: [
          "Training uses the steady 20–40 s of each record. Currents are divided by 4,000 and wavelet coefficients by 60, then cut into windows of 50 time steps, so one example is a 50 × 6 tensor.",
          "The split is temporal inside each scenario: 0–30% and 50–90% train, 30–40% validate, and 40–50% plus 90–100% test. Windows are shuffled after the cut, and the training set is randomly oversampled so no class is the majority.",
          "The test windows are new slices of faults the model has already seen, not held-out severities or turbines. A perfect score on clean simulation shows that the classes separate in this representation. It does not show that the monitor would grade a new machine."
        ]
      },
      {
        heading: "Models",
        points: [
          "The monitor is an LSTM, so a fault pattern can persist in the cell state instead of vanishing across the window. Stack: LSTM 24, 48, 48, and 24 units, dropout 0.1 after each layer, then a 3-way softmax. Loss is categorical cross-entropy, the optimizer is Adam, and the tracked metric is F1.",
          "The same windows also trained a GRU with the same widths (dropout 0.1, 0.2, 0.2, 0.1) and a 2D CNN: 24 and 48 filters of size 2×2, then two dense layers of 48. Recurrent models ran 15 epochs at batch 768; the CNN used batch 512.",
          "On a GPU the 15-epoch LSTM fit took about 781 s and the GRU about 824 s. The CNN finished in about 145 s."
        ]
      },
      {
        heading: "Clean-signal results",
        points: [
          "LSTM and GRU both scored 100% accuracy and macro F1 on the validation windows and on the test windows (about 831,000 test windows, confusion matrices with an empty off-diagonal).",
          "The 2D CNN reached 98.79% test accuracy and 0.9876 macro F1. Every red window was correct. The mistakes sit between green and yellow: about 5,500 green windows called yellow and about 4,600 yellow windows called green."
        ]
      },
      {
        heading: "Noise",
        points: [
          "With noise at SNR 10, training F1 stays high at 96.1%, but training accuracy is 62.6%. Validation falls to 46.3% F1 and 46.0% accuracy.",
          "That gap is the limit of the result. Clean simulated current is easy for an LSTM once every severity has been seen; the same model does not hold its score when the current is noisy. A usable monitor still needs denoising, augmentation, or features that survive SNR 10, plus a split that holds out severities the model has never trained on."
        ]
      }
    ],
    figuresHeading: "Signals and test-set confusion",
    figures: [
      {
        src: "images/utdwind.png",
        wide: true,
        alt: "Wind turbine, generator windings, and an LSTM cell that reads the electrical signal over time",
        caption:
          "The monitor reads the generator windings as a time series and classifies the window with an LSTM.",
        text: [
          "Phase currents enter as the sequence x. The cell state C and the hidden state h carry a fault pattern from one step to the next."
        ]
      },
      {
        src: "images/stem-dwt.png",
        wide: true,
        alt: "Discrete wavelet transform of a time series with a db4 wavelet: original signal, level-3 approximation, and detail coefficients at levels 3, 2, and 1",
        caption:
          "Discrete wavelet transform with a db4 wavelet. Approximation coefficients keep the slow shape; detail coefficients keep the short spikes.",
        text: [
          "The fault records use discrete Meyer at one level. This db4 example shows the same split: low-frequency trend in the approximation, transients in the details."
        ]
      },
      {
        src: "images/stem-current.png",
        wide: true,
        alt: "Phase A stator current over 80 seconds of a normal-operation simulation, active from about 18 to 62 seconds",
        caption:
          "Normal operation, phase A current. The machine is running from about 18 s to 62 s; the model sees only 20–40 s.",
        text: [
          "The same plot for a fault file is the raw input, before the current is scaled by 4,000 and stacked with the other two phases."
        ]
      },
      {
        src: "images/stem-coef.png",
        wide: true,
        alt: "Discrete Meyer approximation coefficients for phases A, B, and C during normal operation",
        caption:
          "Level-1 discrete-Meyer approximation coefficients for phases A, B, and C on the same normal run.",
        text: [
          "These three series are the other half of each window. On a clean record they are smooth and large only while the machine is producing current, which is why a classifier can separate the lab scenarios before any noise is added."
        ]
      },
      {
        src: "images/stem-cm-lstm.png",
        alt: "LSTM test confusion matrix with all mass on the diagonal for classes 0, 1, and 2",
        caption:
          "LSTM test confusion matrix. Classes 0, 1, and 2 are green, yellow, and red.",
        text: [
          "Every test window landed on the diagonal. The GRU matrix is the same pattern. Both scores are on clean windows drawn from scenarios that also appear in training."
        ]
      },
      {
        src: "images/stem-cm-gru.png",
        alt: "GRU test confusion matrix with all mass on the diagonal",
        caption: "GRU test confusion matrix, same split and same clean records.",
        text: [
          "GRU matched the LSTM score. The 15-epoch fit took about 824 s, against about 781 s for the LSTM."
        ]
      },
      {
        src: "images/stem-cm-cnn.png",
        alt: "2D CNN test confusion matrix with residual errors between classes 0 and 1 and none in class 2",
        caption:
          "2D CNN test confusion matrix. Red is exact; the remaining errors are green versus yellow.",
        text: [
          "The CNN is the practical comparison: about five times faster to train, and 98.79% accurate, with the residual confined to the two neighboring classes."
        ]
      }
    ],
    gallery: []
  },
  /* ------------------------------ PROJECTS ------------------------------ */
  {
    id: "ekdrone",
    date: "Grades 11–12",
    kind: "project",
    title: "EkDrone Racing Team",
    role: "Hardware Lead & Pilot",
    org: "TAMS, University of North Texas",
    layout: "build",
    image: "images/ekdrone/prototype.webp",
    imageAlt: "Assembled EkDrone quadrotor standing on a digital scale showing 280.5 g",
    imageCaption: "The assembled prototype weighed 280.5 g in this configuration.",
    companionImage: "images/ekdrone/airframe-parts.webp",
    blurb:
      "I led hardware integration for a four-person racing drone team. I wired the four motors to the control board, configured the receiver, and piloted our test flights.",
    tags: ["3D printing", "CAD", "Electronics", "FPV", "Flight testing"],
    overview: [
      "Four sets of motor wires meet at one small board in the center of our racing drone. My job was to fit that board, the receiver, and the power leads inside the narrow shell.",
      "I built EkDrone with three teammates at TAMS. I checked component compatibility, wired the electronics, and configured the ExpressLRS receiver to work with our RadioMaster TX16S transmitter.",
      "After watching me practice in the simulator, my teammates suggested limiting the power for our first flight. We connected the control board to a computer and set a power limit in the board’s app. I ran the preflight checks and piloted our first flight."
    ],
    details: [
      {
        heading: "From a print layout to individual parts",
        points: [
          "The resin-print preview shows the curved shells raised above the build plate on thin supports. The parts photo shows how the long central shell separates into sections.",
          "To keep the front profile small, we studied how the shell could taper around the electronics. We also sketched wing-shaped rotor supports and compared airfoil profiles in our design studies."
        ],
        photos: [
          {
            src: "images/ekdrone/resin-layout.webp",
            alt: "Resin slicer preview of purple shell sections and smaller parts on support structures",
            caption: "Resin print layout with supports under the curved surfaces.",
            fit: "contain"
          },
          {
            src: "images/ekdrone/airframe-parts.webp",
            alt: "Black body sections, open frame, small mounts, and an X-shaped piece laid out in rows",
            caption: "The central shell, frame, and smaller fittings laid out separately."
          }
        ]
      },
      {
        heading: "Inside the printer",
        points: [
          "We went through several failed prints while building the drone. These two views show our QIDI Plus4 filament printer. It feeds plastic through a heated nozzle to build a part one layer at a time.",
          "In the overhead photo, the white tube guides filament to the print head. The black cable curves alongside it as the carriage moves across the bed."
        ],
        photos: [
          {
            src: "images/ekdrone/printer-front.webp",
            alt: "Front view inside a QIDI Plus4 printer with the print head above the textured build plate",
            caption: "Front view of the print head and build plate."
          },
          {
            src: "images/ekdrone/printer-top.webp",
            alt: "Overhead view of the printer with a curved white filament tube and black cable leading to the print head",
            caption: "Overhead view of the filament feed and carriage."
          }
        ]
      },
      {
        heading: "Wiring and first-person view",
        points: [
          "The central board combines the flight controller and electronic speed controllers. In the photo, the motor wires run out to either side, the receiver sits above the board, and the power connector is below it.",
          "The receiver picks up steering commands from the transmitter. A separate 5.8 GHz video link sends the camera feed to the pilot’s first-person view (FPV) goggles."
        ],
        photos: [
          {
            src: "images/ekdrone/electronics.webp",
            alt: "Four motors wired to a central board with a two-antenna receiver above and yellow power connectors below",
            caption: "The electronics outside the frame, with all four motor connections visible."
          },
          {
            src: "images/ekdrone/fpv-goggles.webp",
            alt: "Black FPV headset with a flat square antenna and a smaller rounded antenna",
            caption: "FPV goggles with two antennas for receiving the camera feed."
          }
        ]
      },
      {
        heading: "Flight testing and next steps",
        points: [
          "I piloted our test flights and tuned the controls to assess how the drone responded to steering inputs.",
          "Our long-term speed target is about 400 km/h (250 mph). We are studying how the shape of the rotor supports, the propellers, and the placement of the electronics affect drag and stability.",
          "We plan to test auto-hover and straight-line assistance to make future flight tests easier to repeat. We also plan to share our build notes with other students."
        ]
      }
    ],
    gallery: []
  },
  {
    id: "UAV",
    date: "Grades 11–12",
    kind: "project",
    title: "Independent UAV Project",
    role: "Independent Drone Builder",
    org: "Quadrotor for autonomous navigation",
    image: "images/drone1.jpg",
    blurb:
      "I independently built a quadrotor with a depth camera, a Jetson onboard computer, and a PX4-capable flight controller. I plan to use it to study autonomous navigation.",
    tags: [
      "PX4",
      "Jetson",
      "Depth Camera",
      "Planned ROS 2",
      "Planned EGO-Planner"
    ],
    links: [],
    overview: [
      "I built this quadrotor independently, separate from our EkDrone racing project. I mounted a depth camera at the front and a Jetson companion computer in the center of the frame. My goal is to study how the drone can use depth measurements to plan a path around obstacles.",
      "The hardware is assembled. I still need to integrate the navigation software and test whether the drone can follow a planned path on its own.",
      "The planned software architecture keeps low-level stabilization and motor control on PX4, while ROS 2 on the Jetson would handle sensor processing, state estimation, and offboard commands. EGO-Planner is intended to generate obstacle-aware trajectories after integration."
    ],
    details: [
      {
        heading: "System architecture",
        points: [
          "Main battery power passes through DC–DC regulation and short-circuit detection before it reaches the Jetson companion computer, the camera, and the RC receiver, so bench and field tests stay within a defined safe envelope.",
          "The flight stack sits on an NxIPX4v2 controller wired to a 2–6S distribution board with 32 A ESC outputs to four corner motors, plus GPS (M1430) and an inertial measurement unit for outdoor position and attitude.",
          "RC remains available for manual control and calibration; after software bring-up, the planned companion-computer link would exchange setpoints and telemetry with PX4 over serial or USB."
        ]
      },
      {
        heading: "Mechanical integration",
        points: [
          "The mechanical layout places a forward-mounted depth camera on the frame, the companion computer and flight controller in the center stack, four brushless motors on the arms, and a central LiPo pack for balance.",
          "Propeller guards and a modular center plate make sensor swaps and wiring checks easier during integration—matching the labeled assembly diagram used during the build.",
          "The photo of the assembled prototype shows the integrated wiring harness, guarded rotors, dual link antennas, and the perception payload ready for ROS 2 bring-up on the bench."
        ]
      },
      {
        heading: "Planned autonomy architecture",
        points: [
          "PX4 is intended to provide the real-time autopilot: sensor drivers, state estimation, and motor mixing on the flight controller, with offboard mode for trajectory tracking from the companion computer.",
          "Planned ROS 2 nodes would publish camera and IMU data, fuse odometry with GPS when available, and bridge MAVLink topics to PX4 for armed flight and mode switching.",
          "After integration, EGO-Planner would build an occupancy representation from depth data, replan local trajectories, and output smooth position commands for obstacle-aware flight."
        ]
      },
      {
        heading: "Summary and outlook",
        points: [
          "The hardware platform combines protected power, PX4-capable flight electronics, Jetson compute, and a depth camera as the basis for future sense–plan–act experiments.",
          "The planned architecture separates perception and planning on the companion computer from low-level control on the flight controller; ROS 2/EGO-Planner integration and closed-loop validation remain future work.",
          "Next steps are ROS 2/PX4 bring-up, depth-camera calibration, GPS-inertial fusion testing, and closed-loop flights that measure planner latency, tracking error, and power draw."
        ]
      }
    ],
    figuresHeading: "Design diagrams and prototype",
    figures: [
      {
        src: "images/uav-architecture.png",
        wide: true,
        alt: "UAV power and avionics block diagram alongside NxIPX4v2 wiring to ESCs, GPS, and IMU",
        caption:
          "Power path (DC–DC, short-circuit detection, Jetson, camera, RC) and PX4 flight-controller wiring on the 2–6S distribution board.",
        text: [
          "The left block diagram is the logical power and compute stack; the right panel is the physical hookup for motors, GPS, and the inertial unit on the NxIPX4v2."
        ]
      },
      {
        src: "images/uav-hardware.jpg",
        wide: true,
        alt: "Labeled quadrotor assembly showing depth camera, onboard computer, flight controller, motors, and battery",
        caption:
          "Exploded mechanical layout: depth camera, companion computer, flight controller, frame, four motors, and center battery pack.",
        text: [
          "This layout guided cable routing and center-of-mass placement while reserving the forward camera placement for future calibration and depth-based planning."
        ]
      },
      {
        src: "images/drone1.jpg",
        wide: true,
        alt: "Assembled quadrotor prototype with propeller guards, depth sensor, and dual antennas on a workbench",
        caption:
          "Integrated prototype after wiring and bench checks, ready for PX4 parameter tuning and ROS 2 launch files.",
        text: [
          "Guards, the forward perception module, and the dual-antenna RC link reflect the same architecture as the schematics—now as a flyable airframe."
        ]
      }
    ],
    gallery: []
  },  
  {
    id: "wing-washout",
    date: "Grade 10",
    kind: "project",
    title: "Wing Washout Study",
    role: "Team Leader & Researcher",
    org: "Jasper High School Science Fair",
    image: "images/wash.jpg",
    blurb:
      "I led our team’s study of a simplified Boeing 737 half-wing in ANSYS Fluent. Across 21 cases, we compared 0°, 3°, and 5° of wing twist at seven angles of attack. More twist delayed or limited airflow separation near the wingtip.",
    tags: ["ANSYS Fluent", "SST k-omega", "CFD", "Aerodynamics"],
    overview: [
      "I presented our simulations at the Jasper High School Science Fair and identified the need for experimental validation. We wanted to know whether twisting the outer part of a wing downward could delay wingtip stall and how that change would affect the lift-to-drag ratio.",
      "Geometry follows a simplified half-wing: root chord 4.9 m, tip chord 1.25 m, semi-span 10.44 m, and quarter-chord sweep 25°. Type 1 sections match the root airfoil (cuts at 3 m); Type 2 sections at 7 m and 10 m use a different-camber airfoil, which acts like built-in aerodynamic twist. On top of that, the outboard section is set to 0°, 3°, or 5° geometric washout while the root reference section remains unchanged.",
      "Cases are named 737-rootTip-angleOfAttack, e.g. 737-0-12 is 0° tip twist at 12° angle of attack and 737-5-18 is 5° tip twist at 18°. Angle of attack runs 0°–18° in 3° steps. Each case saves static pressure, velocity, and velocity vectors on the symmetry plane and on cuts 3 m, 7 m, and 10 m from the root."
    ],
    documents: [
      {
        kicker: "Project report",
        title: "Aerodynamic Properties of the Wing Washout Design",
        authors: "Tianyu Lu and Jingrui Duan",
        pages: 25,
        summary:
          "Full geometry and solver setup, force results for all 21 simulated configurations, spanwise contour analysis, discussion, and bibliography.",
        href: "docs/WingWashoutProjectReport.pdf"
      }
    ],
    details: [
      {
        heading: "Why tip twist matters",
        points: [
          "Sweepback makes the tip see a higher effective angle of attack, so the tip can stall before the root—a loss of roll control. Geometric twist (washout) and aerodynamic twist both shift lift toward the root; I wanted to see that stall sequence in contour form on a 737-like wing.",
          "The baseline wing already mixes aerodynamic twist (two airfoil families) with optional tip geometric twist. The sweep compares 0°, 3°, and 5° tip twist at the same angles of attack."
        ]
      },
      {
        heading: "CFD setup",
        points: [
          "I built and meshed the wing in ANSYS Fluent, trimmed negative-volume cells with local refinement, and kept the mesh near 950k nodes to stay under the student license cap (~1.04M).",
          "Solver: density-based, ideal gas with Sutherland viscosity, operating pressure 79439 Pa, SST k-omega turbulence. Inlet: pressure-far-field at Mach 0.6 and 280 K; outlet: pressure-outlet; wing root: symmetry plane.",
          "The matrix contains 21 cases: three washout settings (0°, 3°, and 5°) at seven angles of attack (0°–18° in 3° steps)."
        ]
      },
      {
        heading: "What the force data show",
        points: [
          "All three configurations reached their highest lift-to-drag ratio in the tested sweep at 3° angle of attack: 16.7 for 0° washout, 16.9 for 3°, and 16.7 for 5°. At 0° angle of attack, added washout reduced L/D; from 6° through 18°, the 5° case had the highest ratio of the three, but only by a modest amount.",
          "At 12° angle of attack, changing from 0° to 5° washout changed CL from 1.13 to 1.12 and CD from 0.183 to 0.172, raising L/D from 6.20 to 6.50 in the numerical output."
        ]
      },
      {
        heading: "Limits of the result",
        points: [
          "This is a student CFD parameter study, not a validated aircraft model. The report does not include a mesh-independence study, comparison with wind-tunnel or published coefficient data, or a numerical uncertainty analysis.",
          "The results support comparisons among these 21 simulations. They do not demonstrate Boeing 737 performance, a best washout angle for an aircraft, or an improvement in real-world flight safety."
        ]
      },
      {
        heading: "What the contours show",
        points: [
          "737-0-0 on the symmetry plane: stagnation at the nose, suction on the upper surface, and a thin wake— the attached baseline.",
          "On 737-0-0, separation begins on the aft upper surface as angle of attack increases. By 9° at 7 m from the root, part of the aft flow is already separated while the 10 m tip still shows only local slow regions—not yet the full reversed wake seen later.",
          "With 0° tip twist, the 10 m station develops severe upper-surface separation above 9°. At 12°, vectors reverse over the aft upper surface, and the separated region persists at 15° and 18°. At the same 15° angle of attack, the 3 m section remains less separated than the tip.",
          "With 5° tip twist, the report identifies local separation at the 10 m station beginning at 12°, but not the broad, complete separation shown by the 0° case. Through 18°, these contours support delayed or limited tip separation within the simulation—not a claim about full-wing stall in flight."
        ]
      }
    ],
    tables: [
      {
        heading: "Lift-to-drag ratio across the sweep",
        caption:
          "Numerical ANSYS Fluent output for 21 cases at Mach 0.6. Values are reported to the precision shown in the project report.",
        columns: [
          "Angle of attack",
          "0° washout",
          "3° washout",
          "5° washout"
        ],
        rows: [
          ["0°", "6.66", "6.11", "5.14"],
          ["3°", "16.7", "16.9", "16.7"],
          ["6°", "15.1", "15.4", "15.6"],
          ["9°", "10.5", "10.9", "10.9"],
          ["12°", "6.20", "6.43", "6.50"],
          ["15°", "4.39", "4.44", "4.48"],
          ["18°", "3.42", "3.44", "3.47"]
        ],
        note:
          "Use these values as within-model comparisons only. They have not been supported by mesh-independence testing, external validation, or uncertainty analysis."
      }
    ],
    figuresHeading: "Selected contours",
    figures: [
      {
        src: "images/washout-0deg-0aoa-pressure.png",
        wide: true,
        alt: "Static-pressure contours on the symmetry plane of the wing at 0 degrees tip twist and 0 degrees angle of attack",
        caption:
          "737-0-0, symmetry plane. Static pressure at 0° tip twist and 0° angle of attack.",
        text: [
          "Stagnation at the nose, suction on the upper surface, and a thin wake—the attached baseline for the 0° tip-twist sweep."
        ]
      },
      {
        src: "images/washout-0deg-12aoa-tip-vectors.png",
        wide: true,
        alt: "Velocity vectors at the wing tip with 0 degrees tip twist and 12 degrees angle of attack, showing a reversed wake",
        caption:
          "737-0-12, 10 m from the root (Type 2 tip section). Velocity vectors at 0° tip twist and 12° angle of attack.",
        text: [
          "The tip is stalled. Vectors over the aft upper surface turn back upstream, with a slow wake off the surface."
        ]
      },
      {
        src: "images/washout-0deg-15aoa-root-vectors.png",
        wide: true,
        alt: "Velocity vectors 3 meters from the wing root at 0 degrees tip twist and 15 degrees angle of attack, still following the airfoil",
        caption:
          "737-0-15, 3 m from the root (Type 1 root section). Velocity vectors at 0° tip twist and 15° angle of attack.",
        text: [
          "Three degrees higher than the strongly separated 12° tip case, this inboard section remains less separated: it retains a sharp suction peak and vectors that mostly follow the airfoil. In this 0° washout model, severe separation develops earlier near the tip."
        ]
      },
      {
        src: "images/washout-5deg-12aoa-tip-vectors.png",
        wide: true,
        alt: "Velocity vectors at the wing tip with 5 degrees of tip twist and 12 degrees angle of attack, showing limited local separation",
        caption:
          "737-5-12, 10 m from the root. Velocity vectors at 5° tip twist and 12° angle of attack.",
        text: [
          "Same station and angle as 737-0-12. The report identifies local separation here, but this cut avoids the broad reversed-flow region visible in the 0° washout case."
        ]
      },
      {
        src: "images/washout-5deg-18aoa-tip-vectors.png",
        wide: true,
        alt: "Velocity vectors at the wing tip with 5 degrees of tip twist and 18 degrees angle of attack",
        caption:
          "737-5-18, 10 m from the root. Velocity vectors at 5° tip twist and 18° angle of attack.",
        text: [
          "At 18°, the simulated tip flow remains less separated than the 0° washout comparison; it does not open into the same thick reversed-flow region shown by 737-0-12."
        ]
      }
    ],
    gallery: []
  },
];
