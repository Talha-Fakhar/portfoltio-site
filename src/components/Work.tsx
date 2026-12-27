import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const workData = [
  {
    name: "Timbits Sports",
    category: "TimHorton · Sports Operations",
    tools: "Ruby on Rails, PostgreSQL, MVC Architecture, RBAC, Vue.js, Redis, Sidekiq",
    image: "/images/timbits-sports-product.png",
  },
  {
    name: "RMR Tim Hortons",
    category: "Stackworx · Franchise Finance",
    tools: "Ruby on Rails, Ledger Systems, Financial Auditing",
    image: "/images/rmr-tim-hortons.png",
  },
  {
    name: "ShadowBox Studios",
    category: "Stackworx · Productions & Media",
    tools: "Ruby on Rails API, React, Evervault, Stripe Escrow, PostgreSQL, RBAC, Redis, Sidekiq, REST APIs",
    image: "/images/shadowbox-studios.png",
  },
  {
    name: "LoadBetter Freight Platform",
    category: "Stackworx · Real-time Freight Marketplace",
    tools: "React, Node.js, Express, PostgreSQL",
    image: "/images/loadbetter.png",
  },
  {
    name: "Smile Cookie Platform",
    category: "Stackworx · CSR & Non-profit Grants",
    tools: "Ruby on Rails, Asynchronous Jobs, Workflow Engine",
    image: "/images/smile-cookie.png",
  },
  {
    name: "My Money Matters",
    category: "Fintech · Financial Wellbeing",
    tools: "ROR, Node.js, Express, Middleware Design, npm, Background jobs, React, PostgreSQL, REST APIs, Auth0, GCP Cloud Run, GCP Compute Engine, Docker, CI/CD",
    image: "/images/my-money-matters.png",
  },
  {
    name: "Bug Tracking System",
    category: "Personal Project · Issue Tracking",
    tools: "Ruby on Rails, Devise, CanCanCan, Role-based permissions, CarrierWave, SQLite, Bootstrap, Minitest",
    image: "/images/bug-tracking-system.png",
  },
];

const Work = () => {
  const workSection = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = workSection.current;
    if (!section) return;

    function getTranslateX() {
      const currentSection = workSection.current;
      if (!currentSection) return 0;

      const boxes = currentSection.getElementsByClassName("work-box");
      const container = currentSection.querySelector(".work-container");
      const firstBox = boxes[0];
      const parent = firstBox?.parentElement;

      if (!container || !firstBox || !parent) return 0;

      const rectLeft = container.getBoundingClientRect().left;
      const parentWidth = parent.getBoundingClientRect().width;
      const padding =
        Number.parseFloat(window.getComputedStyle(firstBox).padding) / 2;

      return Math.max(
        0,
        firstBox.getBoundingClientRect().width * boxes.length -
          (rectLeft + parentWidth) +
          padding
      );
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        id: "work",
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    timeline.to(section.querySelector(".work-flex"), {
      x: () => -getTranslateX(),
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, { scope: workSection });

  return (
    <div className="work-section" id="work" ref={workSection}>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {workData.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
