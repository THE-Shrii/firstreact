import React from "react";
import { Bookmark } from "lucide-react";

const JobCard = (props) => {
  return (
    <div className="job-card">
      <div className="job-header">
        <img
          src={props.logo}
          alt={props.company}
          className="company-logo"
        />
        <span className="saved">Saved <Bookmark size={14}/></span>
      </div>

      <p className="company-name">{props.company} <span>· {props.date}</span></p>
    
      <h2 className="job-title">{props.post}</h2>

      <div className="job-tags">
        <span>{props.tag1}</span>
        <span>{props.tag2}</span>
      </div>

      <div className="job-footer">
        <div>
          <p className="salary">{props.pay}</p>
          <p className="location">{props.location}</p>
        </div>
        <button className="apply-btn">Apply now</button>
      </div>
    </div>
  );
};

export default JobCard;
