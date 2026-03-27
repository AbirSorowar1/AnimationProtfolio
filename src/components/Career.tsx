import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-year-group">
            <h3 className="year-label">2021 - 2023</h3>
            <div className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>Academic Tutor</h4>
                  <h5>MH Care Coaching Center</h5>
                </div>
              </div>
              <p>
                Taught Physics, Mathematics, and Chemistry to high school students. 
                Developed personalized lesson plans and conducted regular assessments. 
                Mentored 50+ students with 90% success rate in competitive exams. 
                Received Best Tutor Award 2023.
              </p>
            </div>
          </div>
          <div className="career-year-group">
            <h3 className="year-label">2025 - 2026</h3>
            <div className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>Full Stack Developer Intern</h4>
                  <h5>Boomdevs Information Technology Company</h5>
                </div>
              </div>
              <p>
                Developed and maintained 10-15 full-stack web applications using React, 
                Node.js, and Firebase. Collaborated with senior developers on responsive 
                interfaces and backend development. Implemented performance optimizations 
                reducing load time by 30%. Successfully delivered 10+ client projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
