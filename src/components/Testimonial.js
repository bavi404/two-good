import React from 'react';
import styled from 'styled-components';

const CustomerReviewSection = styled.section`
  background-color: #f9f9f9;
  padding: 96px 24px;
  text-align: center;
`;

const ReviewHeading = styled.h2`
  font-family: 'Roboto', sans-serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.3;
  color: #111;
  max-width: 800px;
  margin: 0 auto 48px;
`;

const ActionButton = styled.button`
  background: #000;
  color: #fff;
  border: none;
  padding: 16px 32px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  margin-bottom: 16px;
  transition: background 0.3s;

  &:hover {
    background: #222;
  }
`;

const ReviewSubtext = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 0.85rem;
  color: #333;
`;

// Utility function to get testimonial content
const getTestimonialContent = () => ({
  heading: "THANK YOU SO MUCH FOR\nTHE BEAUTIFUL CATERING; IT\nMEANS A LOT WORKING WITH\nA COMPANY SUCH AS TWO\nGOOD CO.",
  buttonText: "SEND YOUR OWN MESSAGE",
  subtext: "Sometimes it's the smallest actions\nthat can make the biggest impact."
});

const CustomerReview = () => {
  const testimonialData = getTestimonialContent();
  
  return (
    <CustomerReviewSection>
      <ReviewHeading>
        {testimonialData.heading.split('\n').map((line, index) => (
          <React.Fragment key={index}>
            {line}<br />
          </React.Fragment>
        ))}
      </ReviewHeading>
      <ActionButton>{testimonialData.buttonText}</ActionButton>
      <ReviewSubtext>
        {testimonialData.subtext.split('\n').map((line, index) => (
          <React.Fragment key={index}>
            {line}<br />
          </React.Fragment>
        ))}
      </ReviewSubtext>
    </CustomerReviewSection>
  );
};

export default CustomerReview;
