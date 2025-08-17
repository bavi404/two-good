import React from 'react';
import styled from 'styled-components';
import brandLogo from '../assets/logo.png';

// Utility function to get social media links
const getSocialMediaLinks = () => [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'YouTube', href: '#' }
];

// Utility function to get company information links
const getCompanyInfoLinks = () => [
  { label: 'Good Things FAQs', href: '#' },
  { label: 'Good Food FAQs', href: '#' },
  { label: 'Good Places', href: '#' },
  { label: 'Pathways', href: '#' },
  { label: 'Careers', href: '#' }
];

const FooterContainer = styled.footer`
  background-color: #f6f6f6;
  padding: 48px 24px 32px;
  font-family: 'Roboto', sans-serif;
  color: #333;
  text-align: center;
`;

const Divider = styled.hr`
  border-top: 3px solid #111111;
  margin: 32px 0;
  width: 100%;
`;

const MainContent = styled.div`
  padding-top: 40px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto 32px;
  text-align: left;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

const LeftColumn = styled.div`
  flex: 1;
  min-width: 160px;
  margin: 12px 0;

  @media (max-width: 768px) {
    order: 2;
    text-align: center;
  }

  p {
    font-size: 0.75rem;
    font-weight: 500;
    color: #777;
    padding-bottom: 10px;
  }

  a {
    display: block;
    font-weight: 450;
    font-size: 0.75rem;
    line-height: 10px;
    margin-bottom: 8px;
    text-decoration: none;
    color: #111;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const RightColumn = styled.div`
  flex: 1;
  min-width: 160px;
  margin: 12px 0;
  text-align: right;

  @media (max-width: 768px) {
    order: 3;
    text-align: center;
  }

  p {
    font-size: 0.75rem;
    font-weight: 500;
    color: #777;
    padding-bottom: 10px;
  }

  a {
    font-weight: 450;
    display: block;
    font-size: 0.75rem;
    line-height: 10px;
    margin-bottom: 8px;
    text-decoration: none;
    color: #111;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const BrandLogoContainer = styled.div`
  flex: 1;
  display: flex;
  margin-top: 8px;
  justify-content: center;
  align-items: center;
  min-width: 100px;

  @media (max-width: 768px) {
    order: 1;
  }

  img {
    height: 200px;
    width: auto;

    @media (max-width: 768px) {
      height: 100px;
      width: auto;
    }
  }
`;

const LegalLinks = styled.div`
  padding-top: 40px;
  font-size: 0.75rem;
  color: #999;
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 24px;
`;

const LandAcknowledgement = styled.p`
  padding-top: 40px;
  max-width: 800px;
  margin: 0 auto;
  font-size: 0.75rem;
  line-height: 1.6;
  color: #333;
`;

const BottomSection = () => {
  const socialLinks = getSocialMediaLinks();
  const companyLinks = getCompanyInfoLinks();
  
  return (
    <FooterContainer>
      <Divider />  
      <MainContent>
        <LeftColumn>
          <p>CONNECT WITH US</p>
          {socialLinks.map((link, index) => (
            <a key={index} href={link.href}>{link.label}</a>
          ))}
        </LeftColumn>

        <BrandLogoContainer>
          <img src={brandLogo} alt="Logo" />
        </BrandLogoContainer>

        <RightColumn>
          <p>THE NITTY GRITTIES</p>
          {companyLinks.map((link, index) => (
            <a key={index} href={link.href}>{link.label}</a>
          ))}
        </RightColumn>
      </MainContent>

      <LegalLinks>
        <span>© TWO GOOD CO. 2023</span>
        <span>TERMS OF USE</span>
        <span>PRIVACY POLICY</span>
      </LegalLinks>

      <LandAcknowledgement>
        We are proud and privileged to have our home on this land, and to be able to continue the long tradition of community coming together around food, begun thousands of years ago by First Nations peoples. As we stand together on this unceded land, we acknowledge our First Nations people, are the original custodians of this land, and we recognise their deep connection to land, water, sky and community which continues today. We pay our deep respects to community elders, past, present and emerging, for they hold the memories, the traditions, the culture and hopes of Aboriginal and Torres Strait Islander peoples. Always was, always will be Aboriginal land.
      </LandAcknowledgement>
    </FooterContainer>
  );
};

export default BottomSection;