import MainLayout from "../layouts/main_layout";
import Card from "../components/card";

export default function Projects() {
  const projects = [
   {
    title: "Adaptive Noise Cancellation & Speech Enhancement",
    description:
      "A speech enhancement pipeline combining deep learning and digital signal processing. Fine-tuned DeepFilterNet3 for speech enhancement and integrated adaptive NLMS filtering for residual noise cancellation. Includes synthetic dataset generation, objective speech-quality evaluation, ONNX deployment, and edge-device optimization.",
    github: "https://github.com/Sashreekkumar/Adaptive-Noise-Cancellation",
  },
  {
    title: "Malaria Vector Taxon Classifier",
    description:
      "An ML pipeline for analysing large-scale genomic data from malaria vector populations. Implements minor allele frequency filtering, dimensionality reduction using Truncated SVD, and classification using 1D CNNs and XGBoost to investigate population-level genetic structure.",
    github: "https://github.com/Sashreekkumar/malaria-vector-taxon-classifier",
  },
  {
    title: "Spanish EIT Transcription Pipeline",
    description:
      "An automated speech transcription and evaluation pipeline for Spanish audio recordings. Uses Faster-Whisper for transcription and Silero VAD for voice activity detection, followed by Levenshtein-distance-based evaluation against target stimulus sentences. Generates structured Excel reports.",
    github: "https://github.com/Sashreekkumar/spanish-eit-transcription-pipeline",
  },
  {
    title: "Research Paper Implementations",
    description:
      "A collection of implementations exploring foundational deep learning architectures and research papers, including Attention Is All You Need, Variational Autoencoders, LoRA, U-Net, ResNet, and VGGNet. Focuses on understanding the underlying architectures and translating research concepts into working implementations.",
    github: "https://github.com/Sashreekkumar/research-paper-implementations",
  },
  {
    title: "Neural Networks from Scratch (NumPy)",
    description:
      "Implementation of neural network components from first principles using NumPy. Explores forward propagation, backpropagation, activation functions, loss functions, and gradient-based optimization without relying on deep learning frameworks.",
    github: "https://github.com/Sashreekkumar/Neural_Network_from_Scratch",
  },
  // {
  //   title: "Micrograd from Scratch",
  //   description:
  //     "An implementation of a lightweight automatic differentiation engine inspired by micrograd. Explores computational graphs, scalar-valued operations, reverse-mode automatic differentiation, and backpropagation to understand the foundations of neural network training.",
  //   github: "https://github.com/Sashreekkumar/micrograd-rust-and-python",
  // },
  {
    title: "Classical Machine Learning Projects",
    description:
      "A collection of classical machine learning projects covering exploratory data analysis, feature engineering, data preprocessing, model selection, hyperparameter tuning, and model evaluation across different datasets.",
    github: "https://github.com/Sashreekkumar/machine-learning-projects",
  },
  ];

  return (
    <MainLayout>
      <div className="w-full xl:grid xl:grid-cols-[22.5%_55%_22.5%]">
        <div className="hidden xl:block" />

        <main className="py-10 px-4 sm:px-6">
          <div
            className="
              columns-1
              sm:columns-2
              xl:columns-3
              gap-6
              xl:gap-8
            "
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="break-inside-avoid mb-6 xl:mb-8"
              >
                <Card
                  title={project.title}
                  description={project.description}
                  github={project.github}
                />
              </div>
            ))}
          </div>
        </main>

        <div className="hidden xl:block" />
      </div>
    </MainLayout>
  );
}