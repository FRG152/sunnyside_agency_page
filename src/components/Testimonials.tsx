import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div className="container_testimonials">
      <h1 className="testimonials_title">CLIENT TESTIMONIALS</h1>
      <div className="testimonials_box">
        {testimonials.map((testimonial) => (
          <div className="testimonials_content">
            <img
              src={testimonial.image}
              alt="image emily"
              className="testimonials_image"
            />
            <p className="testimonials_desc">{testimonial.desc}</p>
            <div>
              <h4 className="testimonials_name">{testimonial.name}</h4>
              <p className="testimonials_job"> {testimonial.job}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
