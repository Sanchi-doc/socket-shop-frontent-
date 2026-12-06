import styled from "styled-components"
import { NavLink } from 'react-router-dom'

export const NavStyle = styled(NavLink)`
  text-transform: capitalize;
`

export const FooterStyle = styled.footer`
  background: var(--surface);
  border-top: 1px solid var(--line);
  color: var(--ink);
  font-size: 14px;

  & > * {
    max-width: 1280px;
    margin-left: auto;
    margin-right: auto;
  }

  padding: 56px 24px 32px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 5px 0;
    color: var(--ink);
    text-decoration: none;
    transition: color 0.2s var(--ease);
  }

  a:hover {
    color: var(--accent);
  }

  @media (max-width: 900px) {
    padding: 40px 16px 24px;
  }
`

export const ColumnsStyled = styled.div`
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
`

export const BrandStyled = styled.div`
  & > a {
    align-items: baseline;
    gap: 6px;
    margin: 0 0 12px;
  }

  & > a span {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  & > a em {
    color: var(--accent);
    font-family: var(--serif);
    font-size: 19px;
  }

  p {
    max-width: 320px;
    margin: 0 0 20px;
    color: var(--muted);
    line-height: 1.6;
  }

  @media (max-width: 900px) {
    grid-column: 1 / -1;
  }
`

export const ColumnStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  h3 {
    margin: 0 0 8px;
    color: var(--ink);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0;
  }
`

export const BottomStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 13px;

  p {
    margin: 0;
  }

  nav {
    display: flex;
    gap: 20px;
  }

  a {
    margin: 0;
    color: var(--muted);
  }
`
