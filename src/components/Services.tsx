import React from "react";
import { services } from "../constants";

const Services = () => {
  return (
    <div id="services" className="container_services">
      {services.map((service) => (
        <React.Fragment key={service.title}>
          <div className={service.box}>
            <h1 className="service_title">{service.title}</h1>
            <p className="service_desc">{service.desc}</p>
            <button className={`btn_learn_more ${service.button}`}>
              LEARN MORE
            </button>
          </div>
          <div className={service.image} />
        </React.Fragment>
      ))}
    </div>
  );
};

export default Services;
