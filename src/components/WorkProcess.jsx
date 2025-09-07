import React from 'react';

function WorkProcess() {
  return (
    <section className="container">
      <div className="work-process flex">
        <div className="work-txt">
          <h1>Work Process</h1>
          <p>My work process is driven by collaboration, structure, and continuous learning to ensure that every project is delivered smoothly and meets real-world goals.</p>
        </div>

        <div className="process-container flex">
          <div className="tag-t">
            <div className="card">
              <div className="icon-box">
                <i className="fas fa-clipboard-list"></i>
              </div>
              <h3>1. Planning</h3>
              <p>Understanding the project requirements and defining the scope of work.</p>
            </div>
            <div className="card">
              <div className="icon-box">
                <i className="fas fa-pencil-ruler"></i>
              </div>
              <h3>2. Design</h3>
              <p>Creating wireframes and prototypes to visualize the project before development.</p>
            </div>
          </div>
          <div className="tag-t">
            <div className="card">
              <div className="icon-box">
                <i className="fas fa-code"></i>
              </div>
              <h3>3. Development</h3>
              <p>Writing clean, efficient code to bring the design to life.</p>
            </div>
            <div className="card">
              <div className="icon-box">
                <i className="fas fa-vial"></i>
              </div>
              <h3>4. Testing</h3>
              <p>Conducting thorough testing to ensure the application is bug-free and meets quality standards.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkProcess;