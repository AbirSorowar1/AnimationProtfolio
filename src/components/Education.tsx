import "./styles/Education.css";

const Education = () => {
  return (
    <div className="education-section section-container" id="education">
      <div className="education-container">
        <h2>
          My <span>Education</span>
        </h2>
        <div className="education-info">
          <div className="education-card">
            <div className="education-degree">
              <h3>B.Sc. in Computer Science & Engineering</h3>
              <h4>Data Science Major</h4>
            </div>
            <div className="education-details">
              <p><strong>University:</strong> East West University, Dhaka, Bangladesh</p>
              <p><strong>Period:</strong> 2021 – 2025</p>
              <p><strong>CGPA:</strong> 3.09 out of 4.00</p>
            </div>
            <div className="education-highlights">
              <h5>Key Achievements:</h5>
              <ul>
                <li>Active member of EWU CSE Club, Robotics Club, and Telecom Club</li>
                <li>Published 2 research papers in IEEE conferences</li>
                <li>Completed 30+ personal and academic projects</li>
                <li>Top 5 in Data War competition (2023)</li>
                <li>Best Tutor Award at MH Care Coaching Center (2023)</li>
              </ul>
            </div>
            <div className="education-courses">
              <h5>Best Grades in Key Courses:</h5>
              <div className="course-list">
                <span className="course-tag">Algorithms A+</span>
                <span className="course-tag">Machine Learning A+</span>
                <span className="course-tag">Software Engineering A+</span>
                <span className="course-tag">Data Communication A+</span>
                <span className="course-tag">Thesis A+</span>
                <span className="course-tag">Data Science A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
