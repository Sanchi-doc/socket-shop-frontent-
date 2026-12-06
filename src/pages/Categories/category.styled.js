import styled from "styled-components";
import { NavLink } from "react-router-dom";

/* product grid: auto-fill cards ≥ 230px like the mockup */
export const ulStyled = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`

export const LiStyled = styled.li`
  border-radius: 18px;
  overflow: hidden;
  background: var(--surface);
  transition: transform 0.3s var(--spring), box-shadow 0.3s var(--ease);

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-hover);
  }
`

export const navLinkImgStyled = styled(NavLink)`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: var(--ink);
  text-decoration: none;
`

export const ImageBoxStyled = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: #e4e5e9;

  ${LiStyled}:nth-child(3n + 2) & {
    background: #dedfe3;
  }

  ${LiStyled}:nth-child(3n) & {
    background: #e7e8ec;
  }
`

export const ImagesProductStyled = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  padding: 20px;
  object-fit: contain;
  transition: transform 0.5s var(--ease);

  ${LiStyled}:hover & {
    transform: scale(1.05);
  }
`

export const BadgeStyled = styled.span`
  position: absolute;
  top: 10px;
  left: 10px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: ${({ $soft }) => ($soft ? 'var(--accent-soft)' : 'var(--ink)')};
  color: ${({ $soft }) => ($soft ? 'var(--accent-ink)' : '#fff')};
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
`

export const InfoStyled = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
`

export const PriceStyled = styled.p`
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--ink);
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;

  s {
    color: var(--muted);
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0;
  }
`

export const titleStyled = styled.h2`
  margin: 0;
  color: var(--ink);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

export const MetaStyled = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  color: var(--muted);
  font-size: 13px;
  text-transform: capitalize;

  span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  svg {
    color: var(--ink);
    font-size: 12px;
  }
`

export const HeadStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
`

export const PageTitleStyled = styled.h1`
  margin: 0;
  color: var(--ink);
  text-transform: capitalize;
`

export const CountStyled = styled.span`
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--surface);
  color: var(--muted);
  font-size: 14px;
  display: inline-flex;
  align-items: center;
`

export const EmptyStyled = styled.p`
  padding: 64px 24px;
  border-radius: 24px;
  background: var(--surface);
  color: var(--muted);
  text-align: center;
`
