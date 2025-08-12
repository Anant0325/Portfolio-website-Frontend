export default function Experience() {
  const experiences = [
    {
      title: "Software Engineer",
      company: "One System Solutions Technologies Pvt. Ltd",
      location: "India",
      period: "Oct 2022 – Aug 2023",
      achievements: [
        "Developed ReactJS front-end integrated with Spring Boot microservices",
        "Reduced API response time by 30% through optimized endpoints",
        "Built responsive restaurant website using ReactJS, Vite, and MUI",
        "Implemented secure REST APIs for payment processing",
        "Improved transaction success rate by 25%",
        "Integrated OAuth authentication and Google Maps API"
      ],
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    },
    {
      title: "Embedded Systems Intern",
      company: "L&T Technology and Services",
      location: "India", 
      period: "Jan 2022 – Oct 2022",
      achievements: [
        "Developed real-time firmware in Embedded C",
        "Worked with ARM Cortex-M4 and STM32 microcontrollers",
        "Applied low-level hardware interaction and bit masking",
        "Optimized build processes for stable IoT solutions",
        "Delivered resource-optimized embedded solutions"
      ],
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Professional Experience</h2>
          <p className="text-lg text-muted-foreground">My journey in software development</p>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-primary/20 h-full"></div>
          
          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex flex-col md:flex-row md:items-center">
                {index % 2 === 0 ? (
                  <>
                    <div className="md:w-1/2 md:pr-8 md:text-right">
                      <div className="bg-card p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                        <h3 className="text-xl font-semibold text-foreground mb-2">{exp.title}</h3>
                        <h4 className="text-primary font-medium mb-2">{exp.company}</h4>
                        <p className="text-muted-foreground mb-4">{exp.period} | {exp.location}</p>
                        <ul className="text-muted-foreground space-y-2 text-sm">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx}>• {achievement}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    {/* Timeline Dot */}
                    <div className="absolute left-2 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-card"></div>
                    
                    <div className="md:w-1/2 md:pl-8">
                      <div className="ml-8 md:ml-0">
                        <img
                          src={exp.image}
                          alt={`${exp.title} workspace`}
                          className="rounded-lg shadow-lg w-full h-48 object-cover"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:w-1/2 md:pr-8">
                      <img
                        src={exp.image}
                        alt={`${exp.title} workspace`}
                        className="rounded-lg shadow-lg w-full h-48 object-cover mr-8 md:mr-0"
                      />
                    </div>
                    
                    {/* Timeline Dot */}
                    <div className="absolute left-2 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-card"></div>
                    
                    <div className="md:w-1/2 md:pl-8">
                      <div className="bg-card p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow ml-8 md:ml-0">
                        <h3 className="text-xl font-semibold text-foreground mb-2">{exp.title}</h3>
                        <h4 className="text-primary font-medium mb-2">{exp.company}</h4>
                        <p className="text-muted-foreground mb-4">{exp.period} | {exp.location}</p>
                        <ul className="text-muted-foreground space-y-2 text-sm">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx}>• {achievement}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
