import styled, { css } from "styled-components";
import { NavLink } from "react-router-dom";

export const HeroGridStyled = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const HeroStyled = styled.div`
  min-height: 520px;
  padding: 48px;
  border-radius: 24px;
  background: var(--dark);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;

  @media (max-width: 900px) {
    min-height: 0;
    padding: 28px 22px;
  }
`

export const PillStyled = styled.span`
  align-self: flex-start;
  padding: 6px 14px;
  border: 1px solid #4a4c55;
  border-radius: 999px;
  color: #c9cbd2;
  font-size: 13px;
  font-weight: 500;
`

export const HeroTitleStyled = styled.h1`
  margin: 0;
  color: #fff;
  font-size: clamp(44px, 6vw, 88px);
  line-height: 0.95;
  letter-spacing: -0.045em;
`

export const HeroButtonsStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

const bigButton = css`
  height: 52px;
  padding: 0 26px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s var(--spring), background 0.2s var(--ease), color 0.2s var(--ease);

  &:hover {
    transform: translateY(-2px);
  }
`

export const LightButtonStyled = styled(NavLink)`
  ${bigButton}
  background: #fff;
  color: var(--ink);
`

export const OutlineButtonStyled = styled(NavLink)`
  ${bigButton}
  border: 1.5px solid #fff;
  color: #fff;

  &:hover {
    background: #fff;
    color: var(--ink);
  }
`

export const SideTilesStyled = styled.div`
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 16px;
  min-height: 520px;

  @media (max-width: 900px) {
    grid-template-rows: none;
    grid-template-columns: 1fr 1fr;
    min-height: 220px;
  }
`

const tile = css`
  position: relative;
  overflow: hidden;
  padding: 28px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-decoration: none;
  transition: transform 0.3s var(--spring);

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 900px) {
    padding: 20px;
  }
`

export const AccentTileStyled = styled.a`
  ${tile}
  justify-content: space-between;
  background: var(--accent);
  color: #fff;

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 700;
  }

  span:first-child {
    font-weight: 500;
    opacity: 0.85;
  }

  strong {
    font-size: 40px;
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.04em;
  }

  em {
    font-family: var(--serif);
    font-weight: 400;
  }
`

export const PhotoTileStyled = styled(NavLink)`
  ${tile}
  justify-content: flex-end;
  background: #d9dbe0;
  color: var(--ink);

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
    transition: transform 0.6s var(--ease);
  }

  &:hover img {
    transform: scale(1.06);
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(255, 255, 255, 0.92) 100%);
  }

  strong,
  span {
    position: relative;
    z-index: 1;
  }

  strong {
    font-size: 28px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
    text-transform: capitalize;
  }

  span {
    color: #3a3c42;
    font-size: 14px;
  }
`

export const TrendingStyled = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 20px;

  & > span {
    margin-right: 6px;
    color: var(--muted);
    font-size: 14px;
  }
`

export const ChipStyled = styled(NavLink)`
  height: 40px;
  padding: 0 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  text-decoration: none;
  transition: border-color 0.2s var(--ease);

  svg {
    color: var(--muted);
  }

  &:hover {
    border-color: var(--ink);
  }
`

export const NavWrap = styled.section`
  margin-top: 72px;
  scroll-margin-top: 140px;

  @media (max-width: 900px) {
    margin-top: 48px;
  }
`

export const SectionHeadStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;

  h2 {
    margin: 0;
    font-size: 44px;
  }

  @media (max-width: 900px) {
    h2 {
      font-size: 32px;
    }
  }
`

export const ViewAllStyled = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink);
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: var(--accent);
  }
`

export const UlHomeStyled = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`

export const PerksStyled = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-top: 48px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 20px;
    border-radius: 18px;
    background: var(--surface);
  }

  svg {
    flex: 0 0 26px;
    width: 26px;
    height: 26px;
    color: var(--accent);
    stroke-width: 1.6;
  }

  span {
    display: flex;
    flex-direction: column;
    gap: 2px;
    color: var(--muted);
    font-size: 14px;
  }

  strong {
    color: var(--ink);
    font-size: 16px;
  }
`
