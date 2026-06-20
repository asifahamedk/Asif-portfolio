function Projects() {
  const projects = [
    {
      title: "Smart Landslide Prediction and Monitoring System",
      description:
      "Developed a machine learning-based system to predict potential landslide occurrences using environmental parameters and historical data. The solution supports early risk assessment and disaster preparedness by identifying vulnerable regions and assisting decision-making processes.",
      tech:"Python • Scikit-learn • Pandas • NumPy • Machine Learning",
      github:"https://github.com/asifahamedk/landslide-final-code",
},
 {
      title: "ReviewGuard – AI Fake Review Detection",
      description:
        "A machine learning application that detects suspicious reviews using NLP techniques and predictive modeling.",
      tech: "Python • Machine Learning • NLP • Django",
      github: "https://github.com/asifahamedk/ReviewGuard-AI   ",
    },
    {
      title: "Smart Beneficiary Mapping System",
      description:
        "A Django-based web application that helps identify eligible beneficiaries for government welfare schemes using demographic filtering and administrative dashboards.",
      tech: "Django • Python • SQLite • Bootstrap",
      github: "https://github.com/asifahamedk/SmartSchemes",
    },
    
   
    
{
      title: "Uber Ride Analytics",
      description:
        "•	Built analytical visualizations using Matplotlib and Seaborn to uncover ride behaviour patterns and business insights, publishing the complete EDA project on GitHub.",
      tech: "Django • Pandas • NumPy • Power BI • Colab",
      github: "https://github.com/asifahamedk/Uber-Ride-Analytics",
    },


  ];

  return (
    <section className="projects" id="projects">
      <div className="section-container">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;