export interface Project {
    id: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    tags: string[];
    imageUrl: string;
    githubUrl?: string;
    liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "medical-imaging-pipeline",
    title: "Deep Learning Pipeline for Medical Imaging",
    shortDescription: "BSc Thesis project focusing on automated data preprocessing and X-ray image classification using deep neural networks.",
    fullDescription: "Designed and implemented an automated data preprocessing and evaluation pipeline for classifying medical X-ray images using deep neural networks. Experimented with and fine-tuned multiple pre-trained architectures through hyperparameter optimization to achieve maximum accuracy.",
    tags: ["Python", "Deep Learning", "TensorFlow", "Keras"],
    imageUrl: "/projects/medical-imaging.png",
    githubUrl: "https://github.com/balazsakos03/allamvizsga_tudorontgen_BalazsAkos",
  },
  {
    id: "realtime-game-logic",
    title: "Real-Time Network-Driven Game Logic",
    shortDescription: "Backend and networking architecture for a 3D racing game controlled wirelessly via mobile devices over a local network.",
    fullDescription: "Developed the core backend and networking logic for a 3D racing game where vehicles are controlled wirelessly over a local network via mobile devices. Implemented real-time packet interception, parsing, and data processing algorithms to ensure low-latency control and smooth gameplay. (Source code available upon request).",
    tags: ["C#", "Unity", "Networking", "UDP/TCP", "Data Serialization"],
    imageUrl: "/projects/game-logic.png",
  },
  {
    id: "indoor-navigation-system",
    title: "Indoor Navigation System (HSUP)",
    shortDescription: "Functional indoor navigation mobile application utilizing PDR technology and ESP32 embedded sensors for calibration.",
    fullDescription: "Served as the sole software engineer in the Hungarian Startup University Program (HSUP) to build a functional indoor navigation mobile application. Implemented Pedestrian Dead Reckoning (PDR) algorithms, combining compass data and step-counters for accurate user tracking. Developed a checkpoint calibration system using ESP32 sensors, utilizing Bluetooth/Wi-Fi signal strength (RSSI) to dynamically correct user positioning.",
    tags: ["Kotlin", "Jetpack Compose", "ESP32", "Embedded Systems", "PDR"],
    imageUrl: "/projects/indoor-nav.png",
    githubUrl: "https://github.com/balazsakos03/hall_finder",
  },
  {
    id: "fpga-neural-network",
    title: "FPGA Neural Network using HLS",
    shortDescription: "Character recognition neural network implemented for FPGA hardware combining High-Level Synthesis and VHDL.",
    fullDescription: "Implemented a character recognition neural network using High-Level Synthesis (HLS) for FPGA hardware. Designed and implemented a hardware-oriented finite state machine (FSM) in VHDL to coordinate data flow and neural network execution. Combined HLS and low-level VHDL development to demonstrate the integration of software-defined neural network logic with FPGA hardware architecture.",
    tags: ["HLS", "VHDL", "FPGA", "Neural Networks"],
    imageUrl: "/projects/fpga-nn.png",
  },
];