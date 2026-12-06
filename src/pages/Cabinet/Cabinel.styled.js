import styled from "styled-components"

export const h2Styled = styled.h1`
  margin: 0 0 8px;
  color: var(--ink);
  font-size: 52px;

  em {
    font-family: var(--serif);
    font-style: italic;
    font-weight: 400;
  }
`

export const SubtitleStyled = styled.p`
  margin: 0 0 24px;
  color: var(--muted);
`

/* account card: form > (label avatar, div fields) */
export const formStyled = styled.form`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 32px;
  max-width: 900px;
  padding: 32px;
  border-radius: 24px;
  background: var(--surface);
`

export const divStyled = styled.div`
  flex: 1 1 320px;
  display: flex;
  flex-direction: column;
  margin: 0;
`

export const paragrafStyled = styled.p`
  margin: 0 0 8px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
`

export const inputStyled = styled.input`
  display: block;
  width: 100%;
  height: 52px;
  margin: 0 0 16px;
  padding: 0 52px 0 16px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  color: var(--ink);
  transition: border-color 0.2s var(--ease), box-shadow 0.2s var(--ease);

  &::placeholder {
    color: var(--muted);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-ring);
  }
`

export const buttonStyled = styled.button`
  align-self: flex-start;
  height: 52px;
  margin-top: 8px;
  padding: 0 28px;
  border: 0;
  border-radius: 14px;
  background: var(--accent);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  transition: transform 0.2s var(--spring), box-shadow 0.2s var(--ease), background 0.2s var(--ease);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(48, 71, 255, 0.28);
    background: var(--accent-hover);
  }
`

export const passStyled = styled.div`
  position: relative;
`

/* eye button sits inside the 48px password input (input has 16px bottom margin) */
export const hideButtonStyled = styled.button`
  position: absolute;
  bottom: 22px;
  right: 6px;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--muted);
  font-size: 18px;
  display: grid;
  place-items: center;

  &:hover {
    color: var(--ink);
    background: var(--soft);
  }
`

export const imageStyle = styled.img`
  display: block;
  width: 220px;
  height: 220px;
  border-radius: 20px;
  object-fit: cover;
  background: var(--soft);
`

export const inputFileStyled = styled.input`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`
export const spanStyled = styled.span`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`

/* upload icon button on the avatar corner */
export const divImageStyled = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 44px;
  height: 44px;
  border: 1.5px solid var(--ink);
  border-radius: 12px;
  background: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.2s var(--spring), border-color 0.2s var(--ease);

  svg {
    fill: var(--ink);
  }

  &:hover {
    transform: translateY(-2px);
    border-color: var(--ink);
  }
`;

export const LabelImageWraper = styled.label`
  position: relative;
  display: block;
  flex: 0 0 auto;
`
