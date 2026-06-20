function Skills() {
  const skills = [
  "Python",
  "Django",
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "SQL",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Machine Learning",
  "NLP",
  "Git",
  "GitHub",
  "Power BI",
  "Jupyter Notebook",
  "Google Colab",
];

  return (
    <section className="skills" id="skills">
      <div className="section-container">
        <h2 className="section-title">Skills</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;