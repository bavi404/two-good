import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import brandLogo from '../assets/logo_transparent.png';
import { ShoppingCart, Menu } from 'lucide-react';

// Utility function to get navigation menu items
const getNavigationItems = () => [
  { label: 'SHOP', href: '#' },
  { label: 'CATERING', href: '#' },
  { label: 'DONATE', href: '#' }
];

const TypographySetup = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Quicksand:wght@300..700&family=Roboto:ital,wght@0,100..900;1,100..900&family=Rubik+Mono+One&display=swap');
`;

const TopBarContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 24px 48px;
  background-color: white;
  border-bottom: 1px solid #ddd;
  top: 0;
  z-index: 1000;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`;

const BrandSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const BrandTitle = styled.div`
  font-family: 'Poppins', sans-serif;
  color: black;
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 0.8;
  letter-spacing: 0.5px;
  text-transform: uppercase;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const BrandImage = styled.img`
  margin-top: 2px;
  height: 60px;

  @media (max-width: 768px) {
    height: 30px;
  }
`;

const ActionSection = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
  }
`;

const NavigationMenu = styled.nav`
  font-family: 'Poppins', sans-serif;
  display: flex;
  align-items: center;
  gap: 24px;

  a {
    font-size: 1rem;
    font-weight: 400;
    color: #222;
    transition: color 0.2s ease;
    text-decoration: none;

    &:hover {
      color: #777;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    display: ${props => (props.isNavigationOpen ? 'flex' : 'none')};
    margin-top: 16px;

    a {
      margin-left: 0;
    }
  }
`;

const ActionIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-left: 72px;

  svg {
    cursor: pointer;

    &:hover {
      color: #777;
    }
  }

  @media (max-width: 768px) {
    position: absolute;
    top: 24px;
    right: 24px;
  }
`;

const NavigationBar = () => {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const navigationItems = getNavigationItems();

  const toggleNavigation = () => {
    setIsNavigationOpen(!isNavigationOpen);
  };

  return (
    <>
      <TypographySetup />
      <TopBarContainer>
        <BrandSection>
          <BrandTitle>
            TWO<br />
            GOOD<br />
            CO.
          </BrandTitle>
          <BrandImage src={brandLogo} alt="Company logo" />
        </BrandSection>

        <ActionSection>
          <NavigationMenu isNavigationOpen={isNavigationOpen}>
            {navigationItems.map((item, index) => (
              <a key={index} href={item.href}>{item.label}</a>
            ))}
          </NavigationMenu>

          <ActionIcons className="mobile-icons">
            <Menu size={24} onClick={toggleNavigation} />
            <ShoppingCart size={24} />
          </ActionIcons>
        </ActionSection>
      </TopBarContainer>
    </>
  );
};

export default NavigationBar;
