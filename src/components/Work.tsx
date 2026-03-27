import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Ramadan Tracker",
    category: "Web App",
    tools: "React, Node.js, Firebase",
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f",
    link: "https://ramadan-tracker-nine.vercel.app/",
  },
  {
    title: "Disney Plus Hotstar Clone",
    category: "Clone",
    tools: "React, Tailwind CSS",
    image: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f",
    link: "https://disney-plus-two-plum.vercel.app/",
  },
  {
    title: "Office Todo Pro 2026",
    category: "Productivity",
    tools: "React, TypeScript, JavaScript",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    link: "https://office-todo-ohld.vercel.app/",
  },
  {
    title: "Pharmacy Management System",
    category: "Management System",
    tools: "React, Node.js, MongoDB",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67",
    link: "http://pharmecy-managment-system.vercel.app/",
  },
  {
    title: "Club Management System",
    category: "Management System",
    tools: "React, Node.js, Firebase",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
    link: "https://club-managment-system.vercel.app/login",
  },
  {
    title: "Forecasting Sustainable Energy Consumption",
    category: "Data Science",
    tools: "Python, Machine Learning, Streamlit",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276",
    link: "https://capstoneprojectb-400.streamlit.app/",
  },
  {
    title: "High Quality Courses Platform",
    category: "Education",
    tools: "React, HTML, CSS, JavaScript",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8",
    link: "https://abirsorowar1.github.io/Boomdevs_First_Project/",
  },
  {
    title: "BMI Calculator Pro",
    category: "Utility",
    tools: "React, HTML, CSS, JavaScript",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c",
    link: "https://abirsorowar1.github.io/office_4_BMI_Cal/",
  },
  {
    title: "Blog Writing Platform",
    category: "Content",
    tools: "React, Node.js, MongoDB",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643",
    link: "https://blog-wrting.vercel.app/",
  },
  {
    title: "Super Shop Management",
    category: "Management System",
    tools: "React, Express, MongoDB",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58",
    link: "https://super-shop-delta.vercel.app/",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                          data-cursor="disable"
                        >
                          View Project
                        </a>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
