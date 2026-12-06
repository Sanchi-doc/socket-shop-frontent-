import styled from "styled-components";

export const NavStyled = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 20px;
  color: var(--muted);
  font-size: 14px;
  text-transform: capitalize;

  a {
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s var(--ease);
  }

  a:hover {
    color: var(--ink);
  }
`

export const SepStyled = styled.span`
  margin: 0 8px;
  color: var(--line-strong);
`

export const CurrentStyled = styled.span`
  color: var(--ink);
`
