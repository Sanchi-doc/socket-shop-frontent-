import styled from "styled-components";

/* "Shop by category" tile: li > a > (img, h2). Tones rotate like the mockup's vibe tiles */
const tones = [
  { bg: '#e4e5e9', ink: '#15161a' },
  { bg: '#2a2b31', ink: '#ffffff' },
  { bg: '#d8cfc4', ink: '#2c2620' },
  { bg: '#cdd3dc', ink: '#15161a' },
  { bg: '#c7d0c4', ink: '#1c2a1e' },
]

export const LiCategoryStyled = styled.li`
  position: relative;
  height: 300px;
  border-radius: 20px;
  overflow: hidden;
  transition: transform 0.3s var(--spring);

  ${tones.map((t, i) => `
    &:nth-child(5n + ${i + 1}) { background: ${t.bg}; --tile-ink: ${t.ink}; }
  `).join('')}

  & > a {
    position: relative;
    height: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    text-decoration: none;
  }

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 560px) {
    height: 220px;
  }
`

export const ImageCategoryStyled = styled.img`
  position: absolute;
  top: 16px;
  left: 50%;
  width: 78%;
  height: 62%;
  object-fit: contain;
  transform: translateX(-50%);
  mix-blend-mode: multiply;
  transition: transform 0.6s var(--ease);

  ${LiCategoryStyled}:nth-child(5n + 2) & {
    mix-blend-mode: normal;
  }

  ${LiCategoryStyled}:hover & {
    transform: translateX(-50%) scale(1.08) rotate(-2deg);
  }
`

export const CategoryStyle = styled.h2`
  position: relative;
  margin: 0;
  color: var(--tile-ink, var(--ink));
  font-family: var(--serif);
  font-size: 44px;
  font-style: italic;
  font-weight: 400;
  line-height: 0.9;
  letter-spacing: -0.01em;
  text-transform: capitalize;

  @media (max-width: 560px) {
    font-size: 32px;
  }
`
