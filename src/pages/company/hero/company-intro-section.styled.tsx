import styled from "styled-components";

export const BaseCompanyIntroContainer = styled.div<{
  backgroundColor: string;
}>`
  background-color: ${(props) => props.backgroundColor};
`;

export const CompanyIntroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[40]};
  max-width: ${({ theme: { layout } }) => layout.container.desktop.maxWidth};
  margin: 0 auto;
  padding-top: ${({ theme }) => theme.spacing[80]};

  @media (width <= 768px) {
    padding: 0;
    gap: ${({ theme }) => theme.spacing[24]};
  }

  & .header-section {
    @media (width <= 768px) {
      padding: ${({ theme }) => `${theme.spacing[40]} 0 0 0`};
    }

    h2 {
      text-align: center;
      ${({ theme }) => theme.typography.heading["56/medium"]}
      max-width: 992px;

      @media (width <= 768px) {
        ${({ theme }) => theme.typography.heading["32/medium"]}
      }
    }
  }

  & img {
    height: 52rem; /** 832px */
    width: 100%;

    @media (width <= 768px) {
      height: 436px;
      width: 100%;
      object-fit: cover;
      object-position: center;
    }
  }
`;
