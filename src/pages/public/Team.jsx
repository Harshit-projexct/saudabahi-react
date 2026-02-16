import { useState } from "react";
import "./Team.css";

import core1 from "../../assets/core1.png";
import core2 from "../../assets/core2.png";
import core3 from "../../assets/core3.png";

import tech1 from "../../assets/tech1.png";
import tech2 from "../../assets/tech2.png";
import tech3 from "../../assets/tech3.png";
import tech4 from "../../assets/tech4.png";
import tech5 from "../../assets/tech5.png";
import finance1 from "../../assets/finance1.png";
import finance2 from "../../assets/finance2.png";
import operation1 from "../../assets/operation1.png";
import operation2 from "../../assets/operation2.png";

export default function Team() {
  const [selected, setSelected] = useState(null);

  const Department = ({ title, members }) => (
    <div className="mt-20">
      <h2 className="department-title">{title}</h2>

      <div className="department-grid">
        {members.map((member, index) => (
          <div
            key={index}
            onClick={() => setSelected(member)}
            className="team-card"
          >
            <img src={member.img} alt={member.name} />
            <div className="team-text">
              <div className="team-front">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
              </div>
              <div className="team-hover">
                <p className="year">{member.year}</p>
                <p className="bio">{member.bio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
          Meet Our Leadership & Core Team
        </h1>
        <p className="mt-4 text-slate-700 max-w-3xl mx-auto text-lg">
          A dedicated team of professionals driving innovation, trust, and
          excellence in fintech and commodity trading.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <Department
          title="Founders & Leadership"
          members={[
            {
              img: core1,
              name: "Sanjay Agarwal",
              role: "CEO & Founder",
              bio: "Visionary entrepreneur leading the company’s strategic direction, business expansion, and regulatory compliance with a strong focus on long-term growth.",
              year: "10+ years of experience",
            },
            {
              img: core3,
              name: "Rekha Agarwal",
              role: "Executive Director",
              bio: "Experienced leader overseeing operations and commodity market strategies, ensuring efficiency, governance, and sustainable business performance.",
              year: "15+ years of experience",
            },
            {
              img: core2,
              name: "Arpit Agarwal",
              role: "Product Engineer",
              bio: "Innovative product engineer responsible for designing, developing, and optimizing technology-driven solutions to enhance platform performance and user experience.",
              year: "10+ years of experience",
            },
          ]}
        />

        <Department
          title="Core Management"
          members={[
            {
              img: operation1,
              name: "Ratika Khandelwal",
              role: "Grievance Officer",
              bio: "Responsible for handling client grievances, ensuring timely resolution, regulatory compliance, and maintaining transparent communication with stakeholders.",
              year: "5+ Years of Experience",
            },
            {
              img: operation2,
              name: "Mohan Choudhary",
              role: "Operations Manager",
              bio: "Oversees day-to-day operations, process optimization, and coordination across teams to ensure smooth execution and operational efficiency.",
              year: "12+ Years of Experience",
            },
            {
              img: core2,
              name: "Arpit Agarwal",
              role: "Product Engineer",
              bio: "Designs, develops, and maintains scalable product features, focusing on performance, reliability, and an improved user experience.",
              year: "10+ Years of Experience",
            },
          ]}
        />

        <Department
          title="Finance & Support Team"
          members={[
            {
              img: finance1,
              name: "Pratiksha Kumari",
              role: "Chief Finance Officer",
              bio: "Leads financial strategy, budgeting, and regulatory compliance, ensuring strong financial governance and long-term fiscal stability.",
              year: "5+ Years of Experience",
            },
            {
              img: finance2,
              name: "Gaurav Verma",
              role: "Accountant",
              bio: "Handles accounting operations, financial reporting, taxation, and day-to-day financial management with accuracy and compliance.",
              year: "1.5+ Years of Experience",
            },
            {
              img: tech2,
              name: "Harish Gurjar",
              role: "Office Assistant",
              bio: "Provides administrative support, manages documentation, and assists with internal coordination to ensure smooth office operations.",
              year: "3+ Years of Experience",
            },
          ]}
        />

        <Department
          title="Technology Team"
          members={[
            {
              img: tech4,
              name: "Pradeep Yadav",
              role: "Head - Backend Developer",
              bio: "Architects and maintains the backend infrastructure for secure and efficient trade processing.",
              year: "8+ Years of Experience",
            },
            {
              img: tech1,
              name: "Anant Mann",
              role: "Head - Mobile Apps",
              bio: "Leads mobile app development, ensuring smooth and secure user experience.",
              year: "6.5+ Years of Experience",
            },
            {
              img: tech3,
              name: "Monika Sharma",
              role: "Application Process QA Analyst",
              bio: "Tests and validates applications, ensuring quality, reliability, and user satisfaction.",
              year: "4+ Years of Experience",
            },
            {
              img: tech5,
              name: "Harshit Kumawat",
              role: "Frontend Developer & Quality Assurance Engineer",
              bio: "Develops responsive UI and performs quality checks to ensure seamless functionality.",
              year: "1.5+ years of exprince",
            },
          ]}
        />
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} className="modal-backdrop">
          <div onClick={(e) => e.stopPropagation()} className="modal-content">
            <img src={selected.img} alt={selected.name} className="modal-img" />
            <h3 className="text-2xl font-semibold mt-4">{selected.name}</h3>
            <p className="text-indigo-600 mt-1">{selected.role}</p>
            <p className="mt-4 text-slate-600 text-sm">{selected.bio}</p>

            <button onClick={() => setSelected(null)} className="modal-close">
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
