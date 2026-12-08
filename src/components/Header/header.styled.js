import styled from "styled-components";
import { NavLink } from "react-router-dom"

export const HeaderStyle = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--surface);
  border-bottom: 1px solid var(--line);

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
`

export const TopRowStyled = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 20px;

  @media (max-width: 900px) {
    padding: 12px 16px;
  }
`

export const LogoStyled = styled(NavLink)`
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;

  span {
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

`

export const SearchWrapStyled = styled.div`
  position: relative;
  z-index: 1;
  flex: 1 1 420px;
  min-width: 0;

  @media (max-width: 900px) {
    order: 3;
    flex-basis: 100%;
  }
`

export const SearchFormStyled = styled.form`
  width: 100%;
  display: flex;
  align-items: center;
  height: 52px;
  border: 1.5px solid var(--ink);
  border-radius: 14px;
  background: var(--surface);
  overflow: hidden;
  transition: box-shadow 0.2s var(--ease);

  &:focus-within {
    box-shadow: 0 0 0 4px var(--accent-ring);
  }

  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0 16px;
    border: 0;
    outline: 0;
    background: transparent;
    font-size: 15px;
  }

  button {
    width: 52px;
    height: 100%;
    border: 0;
    background: var(--accent);
    color: #fff;
    display: grid;
    place-items: center;
    font-size: 20px;
    transition: background 0.2s var(--ease);
  }

  button:hover {
    background: var(--accent-hover);
  }

  @media (max-width: 900px) {
    height: 46px;
  }
`

export const SearchDropdownStyled = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  z-index: 30;
  max-height: 420px;
  overflow-y: auto;
  padding: 8px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 16px 36px rgba(21, 22, 26, 0.14);

  p {
    padding: 12px;
    color: var(--muted);
    font-size: 14px;
  }

  ul {
    display: grid;
    gap: 4px;
  }

  li a {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    padding: 8px;
    border-radius: 10px;
    color: var(--ink);
    text-decoration: none;
  }

  li a:hover,
  li a:focus-visible {
    background: var(--soft);
  }

  img {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    object-fit: contain;
    background: var(--soft);
  }

  li a span {
    overflow: hidden;
    font-size: 14px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  li a strong {
    font-size: 14px;
    white-space: nowrap;
  }
`

export const ActionsStyled = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 900px) {
    margin-left: auto;
  }
`

const iconButton = `
  position: relative;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--ink);
  display: grid;
  place-items: center;
  font-size: 22px;
  transition: background 0.2s var(--ease), color 0.2s var(--ease);

  &:hover {
    background: var(--soft);
  }

  svg {
    stroke-width: 1.6;
  }
`

export const IconLinkStyled = styled(NavLink)`
  ${iconButton}

  &.active {
    color: var(--accent);
  }
`

export const IconButtonStyled = styled.button`
  ${iconButton}
`

export const BadgeStyled = styled.span`
  position: absolute;
  top: 4px;
  right: 2px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--accent);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: grid;
  place-items: center;
  pointer-events: none;
`
