import React from "react";
import "./Home.css";

function TrustedCompanies() {

  const companies = [

    {
      name: "Microsoft",
      logo:
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    },

    {
      name: "Google",
      logo:
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    },

    {
      name: "Amazon",
      logo:
        "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },

    {
      name: "Cisco",
      logo:
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg",
    },

    {
      name: "IBM",
      logo:
        "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    },

   
  ];

  return (

    <div className="trusted-section">

      <h2>
        Zero-Mind is trusted by
        over 20,000+ companies and
        millions of learners around
        the world
      </h2>

      <div className="trusted-logos">

        {companies.map((company, index) => (

          <div
            className="logo-card"
            key={index}
          >

            <img
              src={company.logo}
              alt={company.name}
            />

          </div>

        ))}

      </div>

    </div>
  );
}

export default TrustedCompanies;