import styled from "styled-components"

export const divAboutStyled = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr);
  gap: 32px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`

export const GalleryStyled = styled.div`
  display: flex;
  gap: 12px;
  min-width: 0;

  @media (max-width: 900px) {
    flex-direction: column-reverse;
  }
`

export const ThumbsStyled = styled.div`
  flex: 0 0 88px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 900px) {
    flex-direction: row;
    flex-basis: auto;
  }
`

export const ThumbStyled = styled.button`
  width: 88px;
  height: 110px;
  padding: 8px;
  border: 2px solid ${({ $active }) => ($active ? 'var(--ink)' : 'transparent')};
  border-radius: 14px;
  background: #e4e5e9;
  transition: border-color 0.2s var(--ease);

  &:hover {
    border-color: ${({ $active }) => ($active ? 'var(--ink)' : 'var(--line-strong)')};
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: 900px) {
    width: 64px;
    height: 80px;
  }
`

export const MainImageStyled = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
`

export const imgStyled = styled.img`
  display: block;
  width: 100%;
  height: 680px;
  padding: 48px;
  border-radius: 24px;
  object-fit: contain;
  background: #dedfe3;

  @media (max-width: 900px) {
    height: 420px;
    padding: 24px;
  }
`

export const StockStyled = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-ink);
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
`

export const PanelStyled = styled.div`
  position: sticky;
  top: 140px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 900px) {
    position: static;
  }
`

export const CardStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border-radius: 24px;
  background: var(--surface);

  h3 {
    margin: 0;
    font-size: 18px;
    letter-spacing: -0.02em;
  }

  @media (max-width: 900px) {
    padding: 20px;
  }
`

export const h2Styled = styled.h1`
  margin: 0;
  color: var(--ink);
  font-size: 36px;
  line-height: 1.02;
  letter-spacing: -0.04em;

  @media (max-width: 900px) {
    font-size: 30px;
  }
`

export const ChipsStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  span {
    height: 32px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--soft);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    text-transform: capitalize;
  }

  span:first-child {
    font-weight: 700;
  }

  svg {
    font-size: 12px;
  }
`

export const PriceStyled = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px;
  color: var(--ink);
  font-size: 44px;
  font-weight: 800;
  letter-spacing: -0.04em;

  s {
    color: var(--muted);
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 0;
  }

  span {
    height: 26px;
    padding: 0 10px;
    border-radius: 999px;
    background: var(--ink);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0;
    display: inline-flex;
    align-items: center;
    align-self: center;
  }
`

export const buttonStyled = styled.button`
  height: 56px;
  border: 0;
  border-radius: 14px;
  background: var(--accent);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  transition: background 0.2s var(--ease), transform 0.2s var(--spring);

  &:hover:not(:disabled) {
    background: var(--accent-hover);
    transform: translateY(-2px);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    border: 1.5px solid var(--ink);
    background: var(--surface);
    color: var(--ink);
    cursor: default;
  }
`

export const InfoBoxStyled = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px;
  border-radius: 14px;
  background: var(--accent-soft);
  color: var(--accent-ink);
  font-size: 14px;
  line-height: 1.5;

  svg {
    flex: 0 0 22px;
    width: 22px;
    height: 22px;
  }
`

export const DescriptionStyled = styled.p`
  color: var(--muted);
  line-height: 1.6;
`

export const FactsStyled = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;

  li {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  svg {
    color: var(--accent);
    font-size: 18px;
  }
`

export const LoadingStyled = styled.p`
  padding: 64px 0;
  color: var(--muted);
  text-align: center;
`
