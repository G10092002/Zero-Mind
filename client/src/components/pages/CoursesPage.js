import React from "react";
import "./Courses.css";

function Courses() {
  const courses = [
    {
      title: "Artificial Intelligence",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600",
      level: "Beginner to Advanced",
    },
    {
      title: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600",
      level: "Intermediate",
    },
    {
      title: "React JS",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
      level: "Beginner",
    },
    {
      title: "Cloud Computing",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
      level: "Advanced",
    },
    {
      title: "Cyber Security",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600",
      level: "Intermediate",
    },
    {
      title: "Data Science",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
      level: "Advanced",
    },
    {
      title: "Python Development",
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
      level: "Beginner",
    },
    {
      title: "Full Stack Development",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
      level: "Advanced",
    },
  ];

  return (
    <div className="courses-page">

      <div className="courses-hero">
        <h1>Explore Modern Technology Courses</h1>
        <p>
          Learn AI, Cloud, Web Development, Cyber Security,
          Data Science and more.
        </p>
      </div>

      <div className="courses-grid">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <img
              src={course.image}
              alt={course.title}
            />

            <div className="course-content">
              <h3>{course.title}</h3>

              <p>{course.level}</p>

              <button>
                Enroll Now
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Courses;