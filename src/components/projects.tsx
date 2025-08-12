import { useQuery } from "@tanstack/react-query";
import { Github, ExternalLink, Play, FileText, ChartLine, Gamepad2 } from "lucide-react";

import solitaire from "@assets/generated_images/Solitaire_card_game_interface_fad14d15.png";
import backgammon from "@assets/generated_images/Backgammon_board_game_setup_67e74050.png";

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
  topics: string[];
  updated_at: string;
}

export default function Projects() {
  const { data: repos, isLoading, error } = useQuery<GitHubRepo[]>({
    queryKey: ["/api/github/repos"],
    queryFn: async () => {
      const response = await fetch("/api/github/repos");
      if (!response.ok) {
        throw new Error(`Failed to fetch repositories: ${response.status}`);
      }
      return response.json();
    },
  });

  const featuredProjects = [
    {
      name: "NeoWs",
      title: "NASA Near-Earth Data Explorer",
      description:
        "Full-stack web application integrating NASA APIs to visualize asteroid flyby data and provide real-time Mars weather reports.",
      image:
        "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["TypeScript", "React", "NASA API"],
      demoIcon: ExternalLink,
      demoText: "Live Demo",
    },
    {
      name: "Mars-Weather-Service",
      title: "Mars Weather Service",
      description:
        "Backend service providing real-time Mars weather data with Java Spring Boot and microservices architecture.",
      image:
        "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Java", "Spring Boot", "REST API"],
      demoIcon: FileText,
      demoText: "API Docs",
    },
    {
      name: "Huntington-s-Disease-Prediction",
      title: "Huntington's Disease Prediction",
      description:
        "Statistical and computational analysis to identify acoustic speech biomarkers for disease progression tracking.",
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "Jupyter", "Machine Learning"],
      demoIcon: FileText,
      demoText: "Research",
    },
    {
      name: "House-Price-Prediction",
      title: "House Price Prediction",
      description:
        "Machine learning model for predicting real estate prices using various market and property features.",
      image:
        "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "Jupyter", "Data Science"],
      demoIcon: ChartLine,
      demoText: "Demo",
    },
    {
      name: "BackgammonGame",
      title: "Backgammon Game",
      description:
        "Interactive board game implementation with custom game logic, AI opponents, and intuitive user interface built with React frontend and Spring Boot backend.",
      image: backgammon,
      technologies: ["React", "Spring Boot", "Java", "Game Logic"],
      demoIcon: Gamepad2,
      demoText: "Play Game",
    },
    {
      name: "Solitaire",
      title: "Solitaire Game",
      description:
        "Classic card game implementation with smooth animations, score tracking, and multiple game variations using React and Spring Boot architecture.",
      image: solitaire,
      technologies: ["React", "Spring Boot", "Java", "Animation"],
      demoIcon: Play,
      demoText: "Play Now",
    },
  ];

  const getProjectUrl = (projectName: string) => {
    const repo = repos?.find((r) => r.name === projectName);
    return repo?.html_url || `https://github.com/Anant0325/${projectName}`;
  };

  const getTechColor = (tech: string) => {
    const colors = {
      TypeScript: "bg-blue-100 text-blue-700",
      React: "bg-green-100 text-green-700",
      "NASA API": "bg-purple-100 text-purple-700",
      Java: "bg-orange-100 text-orange-700",
      "Spring Boot": "bg-green-100 text-green-700",
      "REST API": "bg-blue-100 text-blue-700",
      Python: "bg-yellow-100 text-yellow-700",
      Jupyter: "bg-purple-100 text-purple-700",
      "Machine Learning": "bg-red-100 text-red-700",
      "Data Science": "bg-green-100 text-green-700",
      "Game Logic": "bg-blue-100 text-blue-700",
      "UI/UX": "bg-green-100 text-green-700",
      JavaScript: "bg-blue-100 text-blue-700",
      "HTML5 Canvas": "bg-red-100 text-red-700",
      Animation: "bg-purple-100 text-purple-700",
    };
    return colors[tech as keyof typeof colors] || "bg-card text-muted-foreground";
  };

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            Showcasing my latest work and contributions
          </p>
        </div>

        {isLoading && (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading projects...</p>
          </div>
        )}

        {error && (
          <div className="text-center text-red-600">
            <p>Failed to load GitHub repositories. Showing featured projects.</p>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.name}
              className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-1 rounded text-xs ${getTechColor(tech)}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-center">
                  <a
                    href={getProjectUrl(project.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/90 font-medium flex items-center"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Projects */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/Anant0325"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            <Github className="h-5 w-5 mr-2" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
