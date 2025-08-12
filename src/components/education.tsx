import { GraduationCap, University } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "MEngSc in Electronics & Computer Engineering",
      institution: "University College Dublin",
      location: "Dublin, Ireland",
      description: "Advanced studies in computer engineering, software systems, and digital signal processing.",
      icon: GraduationCap,
      color: "bg-primary/10 text-primary"
    },
    {
      degree: "BTech in Electronics & Communication Engineering", 
      institution: "SRM Institute Of Science And Technology",
      location: "Chennai, India",
      description: "Foundation in electronics, communication systems, and programming fundamentals.",
      icon: University,
      color: "bg-emerald-100 text-emerald-600" // kept as-is since no mapping for emerald was provided
    }
  ];

  return (
    <section id="education" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Education</h2>
          <p className="text-lg text-muted-foreground">Academic foundation and continuous learning</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${edu.color}`}>
                  <edu.icon className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {edu.degree}
                  </h3>
                  <p className={`font-medium mb-2 ${
                    index === 0 ? "text-primary" : "text-emerald-600"
                  }`}>
                    {edu.institution}
                  </p>
                  <p className="text-muted-foreground mb-4">{edu.location}</p>
                  <p className="text-muted-foreground">
                    {edu.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
