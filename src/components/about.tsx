import { Mail, MapPin, Phone } from "lucide-react";

export default function About() {
  const skills = [
    { name: "JavaScript", level: 90 },
    { name: "Java", level: 85 },
    { name: "Python", level: 80 },
    { name: "Go", level: 70 },
  ];

  const technologies = [
    "ReactJS", "Spring Boot", "Node.js", "AWS", "Docker", 
    "MongoDB", "PostgreSQL", "Git"
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating innovative solutions with modern technologies
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Professional Summary</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With a Master's degree in Electronics & Computer Engineering from University College Dublin 
              and hands-on experience in full-stack development, I specialize in building scalable web 
              applications and cloud infrastructure solutions.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              During my time at One System Solutions Technologies Pvt. Ltd, I developed ReactJS applications 
              integrated with Spring Boot microservices, achieving 30% improvement in API response times 
              and 25% increase in transaction success rates.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-primary mr-3" />
                <span>sanant0325@gmail.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-primary mr-3" />
                <span>Dublin, Ireland</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-primary mr-3" />
                <span>+353 899 752 021</span>
              </div>
            </div>
          </div>
          
          {/* Skills */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Technical Skills</h3>
            
            {/* Programming Languages */}
            <div className="mb-8">
              <h4 className="text-lg font-medium text-muted-foreground mb-4">Programming Languages</h4>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="bg-card p-3 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out skill-bar" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Frameworks & Tools */}
            <div>
              <h4 className="text-lg font-medium text-muted-foreground mb-4">Frameworks & Tools</h4>
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <span 
                    key={tech}
                    className="bg-primary-100 text-primary px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
