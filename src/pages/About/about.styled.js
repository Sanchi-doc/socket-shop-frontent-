import styled from "styled-components";
import { NavLink } from "react-router-dom";

/* shared text-page styles (About, Privacy policy) */
export const PageStyled = styled.article`
  max-width: 860px;
  margin: 0 auto;
  padding: 56px;
  border-radius: 24px;
  background: var(--surface);
  color: var(--ink);

  @media (max-width: 900px) {
    padding: 28px 20px;
  }

  h2 {
    margin: 40px 0 12px;
    font-size: 24px;
  }

  p,
  li {
    color: #3a3c42;
    font-size: 16px;
    line-height: 1.7;
  }

  p + p {
    margin-top: 12px;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
    padding-left: 20px;
    list-style: disc;
  }

  strong {
    color: var(--ink);
  }

  a {
    color: var(--accent);
    font-weight: 600;
  }
`

export const KickerStyled = styled.span`
  display: inline-block;
  margin-bottom: 20px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
`

export const TitleStyled = styled.h1`
  margin: 0 0 20px;
  font-size: 64px;
  line-height: 0.95;

  @media (max-width: 900px) {
    font-size: 36px;
  }
`

export const LeadStyled = styled.p`
  && {
    color: var(--muted);
    font-size: 19px;
  }
`

export const MetaStyled = styled.p`
  && {
    color: var(--muted);
    font-size: 13px;
  }
`

export const FeaturesStyled = styled.ul`
  && {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 32px 0 0;
    padding: 0;
    list-style: none;
  }

  li {
    padding: 20px;
    border-radius: 18px;
    background: var(--soft);
    font-size: 14px;
    line-height: 1.5;
  }

  li strong {
    display: block;
    margin-bottom: 6px;
    font-size: 16px;
  }

  @media (max-width: 900px) {
    && {
      grid-template-columns: 1fr;
    }
  }
`

export const CtaStyled = styled(NavLink)`
  && {
    display: inline-flex;
    align-items: center;
    height: 52px;
    margin-top: 40px;
    padding: 0 26px;
    border-radius: 14px;
    background: var(--accent);
    color: #fff;
    text-decoration: none;
    transition: transform 0.2s var(--spring), background 0.2s var(--ease);
  }

  &&:hover {
    transform: translateY(-2px);
    background: var(--accent-hover);
  }
`
