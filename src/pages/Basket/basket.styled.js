import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const TitleStyled = styled.h1`
  margin: 0 0 24px;
  color: var(--ink);

  span {
    color: var(--muted);
    font-family: var(--serif);
    font-style: italic;
    font-weight: 400;
  }
`

export const GridStyled = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 40px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const ListStyled = styled.ul`
  padding: 8px 24px;
  border-radius: 24px;
  background: var(--surface);

  @media (max-width: 900px) {
    padding: 4px 16px;
  }
`

export const SummaryStyled = styled.aside`
  position: sticky;
  top: 96px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 28px;
  border-radius: 24px;
  background: var(--surface);

  h2 {
    margin: 0 0 4px;
    font-size: 20px;
  }
`

export const RowStyled = styled.p`
  display: flex;
  justify-content: space-between;
  margin: 0;
  color: var(--muted);
  font-size: 14px;

  span:last-child {
    color: var(--ink);
    font-weight: 600;
  }
`

export const TotalStyled = styled(RowStyled)`
  padding-top: 14px;
  border-top: 1px solid var(--line);
  color: var(--ink);
  font-size: 18px;
  font-weight: 800;

  span:last-child {
    font-weight: 900;
  }
`

export const CheckoutStyled = styled.button`
  width: 100%;
  height: 56px;
  border: 0;
  border-radius: 14px;
  font-size: 16px;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
  transition: transform 0.2s var(--spring), box-shadow 0.2s var(--ease), background 0.2s var(--ease);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(48, 71, 255, 0.28);
    background: var(--accent-hover);
  }
`

export const HintStyled = styled.p`
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  text-align: center;
`

export const EmptyStyled = styled.section`
  border-radius: 24px;
  background: var(--surface);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 80px 0;
  text-align: center;

  h1 {
    margin: 0;
    font-size: 40px;
  }

  p {
    margin: 0 0 12px;
    color: var(--muted);
  }
`

export const LinkButtonStyled = styled(NavLink)`
  height: 52px;
  padding: 0 26px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
`
