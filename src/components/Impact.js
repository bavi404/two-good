import React from 'react';
import styled from 'styled-components';
import impactImage1 from '../assets/imp1.avif';
import impactImage2 from '../assets/imp2.avif';

const SocialEffectSection = styled.section`
  background-color: #f9f9f9;
  padding: 96px 24px;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 0 12px;
  gap: 48px;
  max-width: 1400px;
  margin: 0 auto;
  align-items: flex-start;
  justify-content: space-between;
`;

const TextContent = styled.div`
  flex: 1 1 300px;
  max-width: 500px;

  h3 {
    font-family: 'Roboto', sans-serif;
    font-weight: 700;
    font-size: 1.5rem;
    margin-bottom: 24px;
  }

  p {
    font-family: 'Roboto', sans-serif;
    font-size: 0.95rem;
    color: #333;
    line-height: 1.6;
    margin-bottom: 20px;
  }

  a {
    font-family: 'Roboto', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    color: #111;
    text-decoration: underline;
    cursor: pointer;
  }
`;

const ImageGallery = styled.div`
  display: flex;
  flex-direction: row;
  gap: 24px;
  flex: 0 0 auto;
  padding-top: 100px;

  @media (max-width: 768px) {
      flex-direction: column;
      align-items: center; 
      justify-content: center;
      width: 100%;
  }
  
  img {
    width: 260px;
    height: auto;
    object-fit: cover;
  }
`;

// Utility function to get impact content
const getImpactContent = () => ({
  title: "OUR IMPACT.",
  paragraphs: [
    "The thing is, we don't save anyone.",
    "What we do is provide a safe space for\nwomen to change the course of their own lives.",
    "After many years of living in crisis, abuse and complex trauma, restoring self-worth is\nfoundational for independence. We believe that through experiences that promote love and\nrespect, we can spark and nurture a sense of self-worth for those on the path of healing."
  ],
  callToAction: "HERE'S HOW WE DO IT"
});

const SocialEffect = () => {
  const impactData = getImpactContent();
  
  return (
    <SocialEffectSection>
      <ContentWrapper>
        <TextContent>
          <h3>{impactData.title}</h3>
          {impactData.paragraphs.map((paragraph, index) => (
            <p key={index}>
              {paragraph.split('\n').map((line, lineIndex) => (
                <React.Fragment key={lineIndex}>
                  {line}<br />
                </React.Fragment>
              ))}
            </p>
          ))}
          <a href="#">{impactData.callToAction}</a>
        </TextContent>
        <ImageGallery>
          <img src={impactImage1} />
          <img src={impactImage2} />
        </ImageGallery>
      </ContentWrapper>
    </SocialEffectSection>
  );
};

export default SocialEffect;
