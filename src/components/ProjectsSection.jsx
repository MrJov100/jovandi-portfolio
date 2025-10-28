import { ArrowRight, Github, ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "BerbagiDec",
    description:
      "An application designed to reduce food waste by redistributing surplus food to those in need.",
    image: "/projects/project1.jpeg",
    tags: ["React Native", "Node.js", "Express"],
    demoUrl: "#",
    githubUrl: "https://github.com/HengkyLaurencio/BerbagiDec",
  },
  {
    id: 2,
    title: "GNS3 Network and Socket Implementation",
    description: "Real-time chat and Tic Tac Toe over a simulated network.",
    image: "/projects/project2.jpeg",
    tags: ["Python", "GNS3", "VirtualBox"],
    demoUrl:
      "https://drive.google.com/file/d/1qn4DB94cbp4qKGI31oAc9g9pHgrhNmhN/view",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Adventure With Me - 2D Mobile Game",
    description:
      "A Unity-based 2D adventure game focused on exploration and coin collection.",
    image: "/projects/project3.jpeg",
    tags: ["Unity", "C#", "UI/UX Design"],
    demoUrl: "https://www.youtube.com/watch?v=YVIPh9zy9gg",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "FitSteps – Healthy Lifestyle Platform",
    description:
      "A responsive web platform for workouts, nutrition, and community, built with HTML, CSS, and JavaScript.",
    image: "/projects/project5.png",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://fitsteps-web.vercel.app/",
    githubUrl:
      "https://github.com/MrJov100/UAS_Front-End-Programming_Kelompok-6",
  },
  {
    id: 4,
    title: "Butterfly Classification with CNN and PCA",
    description:
      "Butterfly species classification using CNN and PCA, achieving 75.21% accuracy.",
    image: "/projects/project4.png",
    tags: ["Deep Learning", "Image Processing", "Machine Learning"],
    demoUrl: "https://journal.untar.ac.id/index.php/jiksi/article/view/35125",
  },
  {
    id: 6,
    title: "Interactive Photography Portfolio",
    description:
      "A responsive Bootstrap 5 portfolio with animated galleries and image modals.",
    image: "/projects/project6.png",
    tags: ["Front-End", "UI/UX", "Bootstrap"],
    demoUrl: "https://photography-lifestyle.vercel.app/",
    githubUrl: "https://github.com/MrJov100/TugasBootstrap_535230027",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              {/* Kotak gambar dengan posisi di tengah */}
              <div className="h-48 flex items-center justify-center bg-muted overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/MrJov100"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
