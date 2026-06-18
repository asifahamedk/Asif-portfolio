function Projects() {
  const projects = [
    {
      title: "Smart Beneficiary Mapping System",
      description:
        "A Django-based web application that helps identify eligible beneficiaries for government welfare schemes using demographic filtering and administrative dashboards.",
      tech: "Django • Python • SQLite • Bootstrap",
      github: "https://github.com/asifahamedk/SmartSchemes",
    },
    {
      title: "Uber Ride Analytics Dashboard",
      description:
        "An analytics dashboard built using Django and Python to analyze Uber ride trends, pricing patterns, and customer insights using data visualization.",
      tech: "Django • Pandas • NumPy • JavaScript • Power BI",
      github: "https://github.com/asifahamedk",
    },
    {
      title: "ReviewGuard – AI Fake Review Detection",
      description:
        "A machine learning application that detects suspicious reviews using NLP techniques and predictive modeling.",
      tech: "Python • Machine Learning • NLP • Django",
      github: "https://github.com/asifahamedk/ReviewGuard-AI   ",
    },
    {
      title: "Smart Landslide Prediction and Monitoring System",
      description:
      "Developed a machine learning-based system to predict potential landslide occurrences using environmental parameters and historical data. The solution supports early risk assessment and disaster preparedness by identifying vulnerable regions and assisting decision-making processes.",
      tech:"Python • Scikit-learn • Pandas • NumPy • Machine Learning",
      github:"https://github.com/asifahamedk/landslide-final-code",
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