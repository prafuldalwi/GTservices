import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./../Styles/Homepage.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Homepage() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },

      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },

      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="body" style={{ overflow: "hidden" }}>
      <nav className="navbar navbar-expand-lg navbar-light shadow-sm fixed-top container-fluid">
        <div className="container container-max">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img
              className="main_logo"
              src="https://polite-profiterole-f91408.netlify.app/assets/GT-C6AQMGgn.png"
              alt="Logo"
            />
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto ">
              <li className="nav-item">
                <a className="nav-link active white" href="#services">
                  Services
                </a>
              </li>

              <li className="nav-item ">
                <a className="nav-link white " href="#">
                  Tech Stack
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link white" href="#">
                  Project
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link white" href="#">
                  Industries
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link white" href="#">
                  Contact
                </a>
              </li>

              {/* <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle white   "
            href="#"
            id="navbarDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Dropdown
          </a>

          <ul className="dropdown-menu">
            <li>
              <a className="dropdown-item" href="#">
                Action
              </a>
            </li>

            <li>
              <a className="dropdown-item" href="#">
                Another action
              </a>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <a className="dropdown-item" href="#">
                Something else here
              </a>
            </li>
          </ul>
        </li> */}
            </ul>

            <button className="glass_btn white ">Get Stared</button>
          </div>
        </div>
      </nav>

      <div className="section">
        <div className="container-fluid bg_gtasterix white">
          <div className="container container-max vh-100">
            <div className="row mainTop">
              <div className="col-md-6 justify-content-center align-items-center  ondeSide">
                <button className="glass_btn white ">
                  🚀 Leading IT Services Provider
                </button>

                <h1 className="headingTag mt-3">
                  We build custom software that{" "}
                  <span className="gradient_text">helps businesses thrive</span>{" "}
                  in the digital era
                </h1>

                <p className="headingP">
                  At GTasteriX Pvt. Ltd., we blend innovation with execution to
                  deliver bespoke software, web & mobile apps, E-commerce
                  solutions, and enterprise systems. We manage the complete
                  product lifecycle with top-notch efficiency and agility.
                </p>

                <div className="d-flex gap-5 mt-3">
                  <div>
                    <button className="glass_btn white ">
                      Get Free Consultation
                    </button>
                  </div>
                  <div>
                    <button className="glass_btn white ">Hire Developer</button>
                  </div>
                </div>
              </div>

              <div className="col-md-6 d-flex justify-content-center align-items-center ondeSide">
                <div className="icon_wrapper">
                  <div className="tech_box box1">
                    <i className="fab fa-react"></i>
                  </div>

                  <div className="tech_box box2">
                    <i className="fab fa-js"></i>
                  </div>

                  <div className="tech_box box3">
                    <i className="fab fa-node-js"></i>
                  </div>

                  <div className="tech_box box4">
                    <i className="fab fa-html5"></i>
                  </div>

                  <div className="tech_box box5">
                    <i className="fab fa-css3-alt"></i>
                  </div>

                  <div className="tech_box box6">
                    <i className="fab fa-github"></i>
                  </div>

                  <div className="tech_box box7">
                    <i className="fas fa-database"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    

      <div className="section mt-5" id="services">
        <div className="container container-fluid">
          <div className="sec2Div row">
            <div className="col-md-3">
              <h1 className="sec2H2 pGrey">10+ Years</h1>
              <p>of Expertise</p>
            </div>

            <div className="col-md-3">
              <h1 className="sec2H2">Software Development</h1>
              <p>Projects</p>
            </div>

            <div className="col-md-3">
              <h1 className="sec2H2">Technical Expert</h1>
              <p>Team</p>
            </div>

            <div className="col-md-3">
              <h1 className="sec2H2">Custom Solutions</h1>
              <p>Solutions</p>
            </div>
          </div>

          <div className="text-center  mt-5">
            <h1 className="white">
              Our Comprehensive <span className="service">Services</span>
            </h1>

            <p style={{ fontSize: "20px" }}>
              We offer a full spectrum of IT services to help your business
              succeed in the digital landscape
            </p>
          </div>

          <div class="SecBox">
            <div class="div1">
              <i className="fab fa-node-js"></i>
              <h4>Software Development</h4>
              <p>
                Custom software solutions tailored to your business needs with
                cutting-edge technologies.
              </p>
            </div>
            <div class="div2">
              <i className="fab fa-node-js"></i>
              <h4>SaaS Development</h4>
              <p>
                Scalable cloud-based software as a service applications for
                modern businesses.
              </p>
            </div>
            <div class="div3">
              <i className="fab fa-node-js"></i>
              <h4>Portal Development</h4>
              <p>
                Enterprise portals and web applications with seamless user
                experiences.
              </p>
            </div>
            <div class="div4">
              <i className="fab fa-node-js"></i>
              <h4>UI/UX Design</h4>
              <p>
                Beautiful and intuitive designs that engage users and drive
                conversions.
              </p>
            </div>
            <div class="div5">
              <i className="fab fa-node-js"></i>
              <h4>CMS Development</h4>
              <p>
                Powerful content management systems for easy website management.
              </p>
            </div>
            <div class="div6">
              <i className="fab fa-node-js"></i>
              <h4>AI/ML Development</h4>
              <p>
                Intelligent solutions powered by artificial intelligence and
                machine learning.
              </p>
            </div>
            <div class="div7">
              <i className="fab fa-node-js"></i>
              <h4>Cloud Services</h4>
              <p>
                Cloud infrastructure and migration services for scalable
                applications.
              </p>
            </div>
            <div class="div8">
              <i className="fab fa-node-js"></i>
              <h4>Mobile Application Development</h4>
              <p>Native and cross-platform mobile apps for iOS and Android.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section sec3Back bg_gtasterix">
        <div className="container container-fluid">
          <div className="row">
            <div className="col-md-6">
              <div className="nebula-wrapper-x91">
                <div className="nebula-code-panel-q7">
                  <div className="nebula-jsx-chip-a1">JSX</div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-pink-j2">
                      import React from "react";
                    </span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-cyan-k8">
                      const App = () =&gt; {"{"}
                    </span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-green-f4">return (</span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-pink-j2">
                      &lt;div className="app"&gt;
                    </span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-yellow-r9">
                      &lt;h1&gt;Hello World&lt;/h1&gt;
                    </span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-pink-j2">&lt;/div&gt;</span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-green-f4">);</span>
                  </div>

                  <div className="nebula-line-row-m1">
                    <span className="nebula-dot-blue-v1"></span>
                    <span className="nebula-text-cyan-k8">{"};"}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div>
                <h1 className="white mt-5">
                  Frontend <span className="secH3">Development</span>
                </h1>
                <p>
                  Build modern, fast, and responsive web applications with
                  cutting-edge frontend technologies
                </p>
              </div>

              {/* <div className="liquid-box d-flex align-items-center">
  <i className="fas fa-check-circle tick-icon"></i>

  <h5 className="mb-0">
    Custom Web App Development
  </h5>
</div> */}

              <div class="zxv_liquid_wrapper">
                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">Custom Web App Development</h3>
                </div>

                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">Cross-Browser Compatibility</h3>
                </div>

                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">Responsive Web Design</h3>
                </div>

                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">
                    Single Page Applications (SPAs)
                  </h3>
                </div>

                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">API Integration</h3>
                </div>

                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">Migration</h3>
                </div>

                <div class="zxv_liquid_card">
                  <div class="zxv_icon_box">✓</div>
                  <h3 class="zxv_card_title">Progressive Web Apps (PWAs)</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-14">
              <h1 className="white text-center">
                Hire Dedicated{" "}
                <span className="service">Software Developers</span>
              </h1>
              <p className="scaleP">
                Scale your development team with our skilled professionals. We
                provide pre-vetted developers who seamlessly integrate with your
                existing team and deliver exceptional results.
              </p>

              <div className="SecBox mt-5">
                <div class="div1">
                  <i className="fab fa-node-js"></i>
                  <h4>Expert Developers</h4>
                  <p>Handpicked professionals with proven track records</p>
                </div>
                <div class="div2">
                  <i className="fab fa-node-js"></i>
                  <h4>Flexible Engagement</h4>
                  <p>Full-time, part-time, or project-based hiring models</p>
                </div>
                <div class="div3">
                  <i className="fab fa-node-js"></i>
                  <h4>Quality Assurance</h4>
                  <p>Rigorous testing and code review processes</p>
                </div>
                <div class="div4">
                  <i className="fab fa-node-js"></i>
                  <h4>24/7 Support</h4>
                  <p>Round-the-clock technical support and communication</p>
                </div>
              </div>

              <div className="d-flex gap-5 mt-5 justify-content-center">
                <div>
                  <button className="glass_btn white ">Hire Now</button>
                </div>
                <div>
                  <button className="glass_btn white ">Shedule Call</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section mt-5 bg_gtasterix">
        <div className="container container-fluid mt-5">
          <div className="row">
            <div className="col-md-12 mt-5">
              <h1 className="white text-center">
                Our Technological<span className="service"> Stacks</span>
              </h1>
              <p className="scaleP text-center">
                We leverage the latest and most powerful technologies to build
                robust, scalable solutions
              </p>

              <div className="nx-root-shell">
                <div className="nx-grid-layout">
                  {/* CARD 1 */}

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-blue-light"></span>
                      Backend
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-blue-chip">Python</span>
                      <span className="nx-chip-pill nx-blue-chip">Java</span>
                      <span className="nx-chip-pill nx-blue-chip">Node JS</span>
                      <span className="nx-chip-pill nx-blue-chip">.NET</span>
                    </div>
                  </div>

                  {/* CARD 2 */}

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-green-light"></span>
                      CMS
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-green-chip">
                        WordPress
                      </span>
                    </div>
                  </div>

                  {/* CARD 3 */}

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-purple-light"></span>
                      Frameworks
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-purple-chip">
                        Spring Boot
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Laravel
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Django
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Codeigniter
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Ruby on Rails
                      </span>
                    </div>
                  </div>

                  {/* CARD 4 */}

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-orange-light"></span>
                      Frontend
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-orange-chip">
                        ReactJS
                      </span>

                      <span className="nx-chip-pill nx-orange-chip">
                        AngularJS
                      </span>

                      <span className="nx-chip-pill nx-orange-chip">VueJS</span>

                      <span className="nx-chip-pill nx-orange-chip">
                        NextJS
                      </span>

                      <span className="nx-chip-pill nx-orange-chip">
                        JavaScript
                      </span>
                    </div>
                  </div>

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-green-light"></span>
                      CMS
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-green-chip">
                        WordPress
                      </span>
                    </div>
                  </div>

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-purple-light"></span>
                      Frameworks
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-purple-chip">
                        Spring Boot
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Laravel
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Django
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Codeigniter
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Ruby on Rails
                      </span>
                    </div>
                  </div>

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-orange-light"></span>
                      Frontend
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-orange-chip">
                        ReactJS
                      </span>

                      <span className="nx-chip-pill nx-orange-chip">
                        AngularJS
                      </span>

                      <span className="nx-chip-pill nx-orange-chip">VueJS</span>

                      <span className="nx-chip-pill nx-orange-chip">
                        NextJS
                      </span>

                      <span className="nx-chip-pill nx-orange-chip">
                        JavaScript
                      </span>
                    </div>
                  </div>

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-green-light"></span>
                      CMS
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-green-chip">
                        WordPress
                      </span>
                    </div>
                  </div>

                  <div className="nx-frost-panel">
                    <div className="nx-panel-heading">
                      <span className="nx-led-dot nx-purple-light"></span>
                      Frameworks
                    </div>

                    <div className="nx-chip-wrap">
                      <span className="nx-chip-pill nx-purple-chip">
                        Spring Boot
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Laravel
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Django
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Codeigniter
                      </span>

                      <span className="nx-chip-pill nx-purple-chip">
                        Ruby on Rails
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section mt-5 mb-5">
        <div className="">
          <div className="row">
            <div className="col-md-12 mt-5">
              <div className="container container-fluid">
                <h1 className="white">
                  Featured <span style={{ color: "#417aff" }}>Projects</span>
                </h1>
                <p>A showcase of our industry-focused digital solutions</p>
              </div>

              <div className="mt-5">
                <Slider className="mt-5" {...settings}>
                  {/* Card 1 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/matrimony-YOZ3VMfW.jpg"
                          alt="Matrimony"
                        />

                        <span className="fp-badge fp-pink">Social</span>
                      </div>

                      <div className="fp-content">
                        <h3>Matrimony</h3>

                        <p>
                          A secure matrimony platform supporting profile
                          creation, intelligent matchmaking
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/caryanamindia-C6W2wE22.jpg"
                          alt="Caryanamindia"
                        />

                        <span className="fp-badge fp-orange">Automotive</span>
                      </div>

                      <div className="fp-content">
                        <h3>Caryanamindia</h3>

                        <p>
                          Automotive service management platform with
                          maintenance tracking and workshop operations.
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/nativetalent-D8B8askT.jpeg"
                          alt="Native Talent"
                        />

                        <span className="fp-badge fp-blue">Recruitment</span>
                      </div>

                      <div className="fp-content">
                        <h3>Native Talent</h3>

                        <p>
                          Recruitment management system for sourcing,
                          interviews, and employer collaboration.
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/autocarcare-BRXMoheW.jpeg"
                          alt="Auto Car Care"
                        />

                        <span className="fp-badge fp-orange">Automotive</span>
                      </div>

                      <div className="fp-content">
                        <h3>Auto Car Care</h3>

                        <p>
                          Digital car care solution for service bookings and
                          customer engagement workflows.
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/matrimony-YOZ3VMfW.jpg"
                          alt="Matrimony"
                        />

                        <span className="fp-badge fp-pink">Social</span>
                      </div>

                      <div className="fp-content">
                        <h3>Matrimony</h3>

                        <p>
                          A secure matrimony platform supporting profile
                          creation, intelligent matchmaking
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/caryanamindia-C6W2wE22.jpg"
                          alt="Caryanamindia"
                        />

                        <span className="fp-badge fp-orange">Automotive</span>
                      </div>

                      <div className="fp-content">
                        <h3>Caryanamindia</h3>

                        <p>
                          Automotive service management platform with
                          maintenance tracking and workshop operations.
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/nativetalent-D8B8askT.jpeg"
                          alt="Native Talent"
                        />

                        <span className="fp-badge fp-blue">Recruitment</span>
                      </div>

                      <div className="fp-content">
                        <h3>Native Talent</h3>

                        <p>
                          Recruitment management system for sourcing,
                          interviews, and employer collaboration.
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="fp-slide">
                    <div className="fp-card">
                      <div className="fp-image-wrap">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/autocarcare-BRXMoheW.jpeg"
                          alt="Auto Car Care"
                        />

                        <span className="fp-badge fp-orange">Automotive</span>
                      </div>

                      <div className="fp-content">
                        <h3>Auto Car Care</h3>

                        <p>
                          Digital car care solution for service bookings and
                          customer engagement workflows.
                        </p>

                        <div className="fp-tags">
                          <span>React</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section mt-5 bg_gtasterix">
        <div className="container container-fluid mt-5">
          <div className="row">
            <div className="col-md-12 mt-5">
              <div>
                <h1 className="white text-center">
                  Industries We <span className="secH3">Serve</span>
                </h1>
                <p className=" text-center">
                  Delivering specialized solutions across diverse industries
                  with domain expertise
                </p>
              </div>

              <div>
                <div className="industry-grid">
                  <div className="industry-card">
                    <div className="icon-box pink">
                      <i className="far fa-heart"></i>
                    </div>
                    <h3>Healthcare</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box orange">
                      <i className="fas fa-shopping-cart"></i>
                    </div>
                    <h3>Retail & Ecommerce</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box blue">
                      <i className="fas fa-graduation-cap"></i>
                    </div>
                    <h3>Education</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box green">
                      <i className="fas fa-home"></i>
                    </div>
                    <h3>Real Estate</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box gray">
                      <i className="fas fa-industry"></i>
                    </div>
                    <h3>Manufacturing</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box purple">
                      <i className="far fa-newspaper"></i>
                    </div>
                    <h3>Media & News</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box royal">
                      <i className="fas fa-building"></i>
                    </div>
                    <h3>Banking & Finance</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box cyan">
                      <i className="fas fa-truck"></i>
                    </div>
                    <h3>Logistic</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box orange">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <h3>Insurance</h3>
                  </div>

                  <div className="industry-card">
                    <div className="icon-box pink">
                      <i className="fas fa-broadcast-tower"></i>
                    </div>
                    <h3>Telecommunication</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section contact-section">
        <div className="container container-fluid">
          <div className="row ">
            <div className="">
              <h1 className="white text-center">
                Get In <span className="secH3">Touch</span>
              </h1>
              <p className=" text-center">
                Ready to start your project? Contact us today and let's build
                something amazing together
              </p>
            </div>

            {/* Left Side */}
            <div className="col-md-6 mt-5">
              <div className="contact-card">
                <div className="contact-icon blue">
                  <i className="far fa-envelope"></i>
                </div>
                <div>
                  <span>Email</span>
                  <h5>Info@gtasterix.com</h5>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon green">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div>
                  <span>Phone</span>
                  <h5>+91 9209257944</h5>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon pink">
                  <i className="fas fa-globe"></i>
                </div>
                <div>
                  <span>Website</span>
                  <h5>www.gtasterix.com</h5>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon blue">
                  <i className="fab fa-linkedin-in"></i>
                </div>
                <div>
                  <span>LinkedIn</span>
                  <h5>linkedin.com/in/gtasterix</h5>
                </div>
              </div>

              <div className="contact-card address-card">
                <div className="contact-icon orange">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <span>Address</span>
                  <h5>
                    Office No. 510 & 511, 5th Floor, B Wing, Gera Imperium
                    Gateway, Nashik Phata, Pune
                  </h5>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="col-md-6 mt-5">
              <form className="contact-form">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    rows="7"
                    className="form-control"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button type="submit" className="send-btn">
                  <i className="far fa-paper-plane me-2"></i>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container container-fluid">
          <div className="row">
            <div className="col-md-16">
              <footer className="footer">
                <div className="footer-glow"></div>

                <div className="mt-5">
                  <div className="footer-content mt-5">
                    {/* Company Info */}
                    <div className="footer-col">
                      <div className="logo">
                        <img
                          src="https://polite-profiterole-f91408.netlify.app/assets/GT-C6AQMGgn.png"
                          alt="GTasterix"
                          className="logo-img"
                        />
                      </div>

                      <p className="footer-desc">
                        We blend innovation with execution to deliver bespoke
                        software solutions that help businesses thrive in the
                        digital era.
                      </p>

                      <p className="copyright">
                        © 2026 GTasterix IT Services Pvt. Ltd. All rights
                        reserved.
                      </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                      <h3>Quick Links</h3>

                      <ul>
                        <li>
                          <a href="/">Services</a>
                        </li>
                        <li>
                          <a href="/">Tech Stack</a>
                        </li>
                        <li>
                          <a href="/">Projects</a>
                        </li>
                        <li>
                          <a href="/">Industries</a>
                        </li>
                        <li>
                          <a href="/">Contact</a>
                        </li>
                      </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                      <h3>Contact Info</h3>

                      <ul className="contact-list">
                        <li>
                          <i className="far fa-envelope"></i>
                          info@gtasterix.com
                        </li>

                        <li>
                          <i className="fas fa-phone-alt"></i>
                          +91 9209257944
                        </li>

                        <li>
                          <i className="fas fa-globe"></i>
                          www.gtasterix.com
                        </li>

                        <li>
                          <i className="fab fa-linkedin-in"></i>
                          linkedin.com/in/gtasterix
                        </li>
                      </ul>
                    </div>

                    {/* Location */}
                    <div className="footer-col">
                      <h3>Location</h3>

                      <div className="location">
                        <i className="fas fa-map-marker-alt"></i>

                        <p>
                          Office No. 510 & 511, 5th Floor,
                          <br />
                          B Wing, Gera Imperium Gateway,
                          <br />
                          Nashik Phata, Pune
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="footer-bottom">
                    <p>Designed by GTasterix Team</p>

                    <div className="footer-links">
                      <a href="/">Privacy Policy</a>
                      <a href="/">Terms of Service</a>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>


      
    </div>
  );
}

export default Homepage;
