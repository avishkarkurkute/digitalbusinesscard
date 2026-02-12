import React from "react";
import EDMPhoto from "../images/avishkarkurkute.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";

export default function Info() {
  return (
    <div className="info">
      <img className="info--photo" src={EDMPhoto} alt="Avishkar Kurkute" />
      <h1 className="info--fullname">Avishkar Kurkute</h1>
      <h5 className="info--role">Software Engineer</h5>
      <p className="info--website">
        <a
          className="info--websiteLink"
          href="https://www.linkedin.com/in/avishkar-kurkute-594a57206/"
          target="_blank"
          rel="noopener noreferrer"
        >
          avishkarkurkute.com
        </a>
      </p>
      <div className="info--buttons">
        <address>
          <a href="mailto:avishkarkurkute701@gmail.com">
            {" "}
            <button className="button button--email">
              <FontAwesomeIcon icon={faEnvelope} className="info--icon" />
              Email
            </button>
          </a>
        </address>
        <a
          href="https://www.linkedin.com/in/avishkar-kurkute-594a57206/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="button button--linkedin">
            <FontAwesomeIcon icon={faLinkedin} className="info--icon" />
            LinkedIn
          </button>
        </a>
      </div>
    </div>
  );
}
