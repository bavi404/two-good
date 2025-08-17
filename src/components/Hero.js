import React from 'react';
import styled from 'styled-components';
//import heroImage from '../assets/hero-bg.png';
import productImage1 from '../assets/cat1.avif';
import productImage2 from '../assets/cat2.avif';
import productImage3 from '../assets/cat3.avif';
import backgroundVideo from '../assets/header-video.mp4';

// Utility function to generate product data
const generateProductData = () => [
  {
    image: productImage1,
    label: "SHOP",
    title: "NEW GOODIES",
    backgroundColor: "#D4EEC7"
  },
  {
    image: productImage2,
    label: "SHOP", 
    title: "PANTRY",
    backgroundColor: "#F8E8DE"
  },
  {
    image: productImage3,
    label: "SHOP",
    title: "BATH", 
    backgroundColor: "#F1F1F1"
  }
];

const MainBannerSection = styled.section`
  background-color: #fff;
  padding: 0 20px;
  box-sizing: border-box;
`;

const BannerContent = styled.div`
  width: 100%;
  max-width: 1200px;
  box-sizing: border-box;

  h1 {
    margin-top: 40px;
    font-family: 'Poppins', serif;
    font-size: 11.5rem;
    font-weight: 700;
    line-height: 0.9;
    margin-bottom: 24px;
    color: #111111;

    @media (max-width: 768px) {
      font-size: 3.5rem;
    }
  }

  img {
    width: 100%;
    max-width: 100%;
    height: auto;
    margin-bottom: 24px;
    display: block;

    @media (max-width: 768px) {
      width: 100%;  // Already handled by width: 100%
      max-width: 100%;
    }
  }
`;

const ProductCardsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 0 48px;
  margin-top: 48px;

  @media (max-width: 768px) {
      justify-content: center;
    }
`;      

const ProductCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  height: auto;

  img {
    width: 100%;
    height: auto;
    object-fit: cover;
  }
`;

const BackgroundVideoPlayer = styled.video`
  width: 100%;
  height: auto;
  display: block;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
  }
`;

const FloatingActionButton = styled.button`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translateX(-50%);
  background-color: ${props => props.backgroundColor || '#eee'};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px 20px;
  border-radius: 999px;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  .indicator {
    width: 10px;
    height: 10px;
    background: black;
    border-radius: 50%;
  }

  .actionText {
    font-weight: normal;
    color: #000;
  }

  .highlightText {
    font-weight: bold;
  }

  .directionArrow {
    font-weight: bold;
  }
`;


const MainBanner = () => {
  const productItems = generateProductData();
  
  return (
    <MainBannerSection>
      <BannerContent>
        <h1>CHANGE<br />THE COURSE</h1>
      </BannerContent>

      <BackgroundVideoPlayer
        src= {backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      <ProductCardsContainer>
        {productItems.map((item, index) => (
          <ProductCard key={index}>
            <img src={item.image} alt={item.title} />
            <FloatingActionButton backgroundColor={item.backgroundColor}>
              <div className="indicator" />
              <div className="actionText">{item.label}</div>
              <div className="highlightText">{item.title}</div>
              <div className="directionArrow">›</div>
            </FloatingActionButton>
          </ProductCard>
        ))}
      </ProductCardsContainer>
    </MainBannerSection>
  );
};

export default MainBanner;
