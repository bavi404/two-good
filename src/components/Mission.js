import React from 'react';
import styled from 'styled-components';

// Utility function to get mission content
const getMissionContent = () => ({
  heading: "WE BELIEVE IN PEOPLE,\nUNTIL THEY BELIEVE IN\nTHEMSELVES AGAIN.",
  description: [
    "Everything we do is designed to rebuild self worth and independence,\nin order to break free from the cycle of disadvantage.",
    "With every purchase you make with us, you're helping to change the\ncourse of someone's life; you're walking alongside vulnerable women\nas they find their way home again."
  ],
  callToAction: "SHOP TO SUPPORT"
});

const CompanyVisionSection = styled.section`
  background: #fff;
  padding: 96px 48px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 48px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 64px 24px;
    align-items: center;
  }
`;

const VisionContent = styled.div`
  flex: 1;
  min-width: 300px;

  @media (max-width: 768px) {
    width: 100%;
    text-align: center; /* Optional: centers the heading */
  }

  h1 {
    font-family: 'Roboto', sans-serif;
    font-size: clamp(2rem, 4vw, 4rem);
    font-weight: 800;
    line-height: 1.2;
    color: #111;
  }
`;

const VisionDescription = styled.div`
  flex: 1;
  max-width: 300px;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
    text-align: center;
  }

  p {
    font-family: 'Roboto', sans-serif;
    font-size: 1rem;
    color: #333;
    line-height: 1.6;
    margin-bottom: 20px;
  }

  a {
    font-family: 'Roboto', sans-serif;
    font-size: 0.9rem;
    color: #757474ff;
    text-decoration: underline;
    text-underline-offset: 4px;
    letter-spacing: 0.5px;

    &:hover {
      color: #000;
    }
  }
`;

const CompanyVision = () => {
  const missionData = getMissionContent();
  
  return (
    <CompanyVisionSection>
      <VisionContent>
        <h1>
          {missionData.heading.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}<br />
            </React.Fragment>
          ))}
        </h1>
      </VisionContent>
      <VisionDescription>
        {missionData.description.map((paragraph, index) => (
          <p key={index}>
            {paragraph.split('\n').map((line, lineIndex) => (
              <React.Fragment key={lineIndex}>
                {line}<br />
              </React.Fragment>
            ))}
          </p>
        ))}
        <a href="#">{missionData.callToAction}</a>
      </VisionDescription>
    </CompanyVisionSection>
  );
};

export default CompanyVision;
