import styled from "styled-components";

/* cart row: li > (img, div > (h2, stepper, p price, remove button)) */
export const LiStyled = styled.li`
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 18px;
  align-items: center;
  padding: 16px 0;

  & + & {
    border-top: 1px solid var(--line);
  }

  p {
    margin: 0;
    color: var(--ink);
    font-weight: 700;
  }
`

export const ImgStyled = styled.img`
  width: 120px;
  height: 120px;
  padding: 12px;
  border-radius: 14px;
  object-fit: contain;
  background: #e4e5e9;
`

export const H1Styled = styled.h2`
  margin: 6px 0;
  color: var(--ink);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.35;
`

export const divColumnStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
`

/* quantity stepper */
export const DivStyled = styled.div`
  display: inline-flex;
  align-items: center;
  height: 42px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;

  p {
    min-width: 40px;
    text-align: center;
    font-size: 14px;
    font-weight: 600;
  }
`

export const buttonStyled = styled.button`
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  display: grid;
  place-items: center;

  /* overrides the green/red fill set in JSX */
  svg {
    fill: var(--ink);
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
`

export const removeButtonStyled = styled.button`
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s var(--ease);

  &:hover {
    color: var(--danger);
  }
`
