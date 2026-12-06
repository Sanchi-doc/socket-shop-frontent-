import styled, { css } from "styled-components";
import { NavLink } from 'react-router-dom'

export const NavStyled = styled.nav`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: 900px) {
    padding: 0 16px;
  }
`

export const NavList = styled.ul`
  display: flex;
  gap: 0 28px;
  overflow-x: auto;
  scrollbar-width: none;
  font-size: 14px;
  font-weight: 500;

  &::-webkit-scrollbar {
    display: none;
  }
`

const navLink = css`
  position: relative;
  display: block;
  padding: 12px 0;
  color: var(--nav);
  text-decoration: none;
  text-transform: capitalize;
  white-space: nowrap;
  transition: color 0.2s var(--ease);

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: var(--ink);
    transform: scaleX(0);
    transition: transform 0.3s var(--ease);
  }

  &:hover,
  &.active {
    color: var(--ink);
  }

  &.active::after {
    transform: scaleX(1);
  }
`

export const CategoryStyle = styled(NavLink)`
  ${navLink}
`

export const HomeStyled = styled(NavLink)`
  ${navLink}
`
