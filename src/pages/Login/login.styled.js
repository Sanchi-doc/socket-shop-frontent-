import styled, { css } from "styled-components";
import { NavLink } from "react-router-dom";

export const formBase = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
  margin: 32px auto 0;
  padding: 40px;
  border-radius: 24px;
  background: var(--surface);

  @media (max-width: 560px) {
    padding: 24px 20px;
  }

  button[type='submit'] {
    width: 100%;
    height: 56px;
    margin-top: 8px;
    border: 0;
    border-radius: 14px;
    font-size: 16px;
    background: var(--accent);
    color: #fff;
    font-weight: 700;
    transition: transform 0.2s var(--spring), box-shadow 0.2s var(--ease), background 0.2s var(--ease);
  }

  button[type='submit']:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(48, 71, 255, 0.28);
    background: var(--accent-hover);
  }

  button[type='submit']:active {
    transform: translateY(0) scale(0.98);
  }
`

export const inputBase = css`
  display: block;
  width: 100%;
  height: 52px;
  margin: 0;
  padding: 0 16px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: #fff;
  color: var(--ink);
  font-weight: 400;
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

export const formStyled = styled.form`
  ${formBase}
`

export const inputStyled = styled.input`
  ${inputBase}
`

export const TitleStyled = styled.h1`
  margin: 0;
  color: var(--ink);
  font-size: 44px;
`

export const SubtitleStyled = styled.p`
  margin: -8px 0 8px;
  color: var(--muted);
`

export const LabelStyled = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
`

/* password input + eye button inside it */
export const PassWrapStyled = styled.div`
  position: relative;

  input {
    padding-right: 52px;
  }

  button {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: 10px;
    background: transparent;
    color: var(--muted);
    display: grid;
    place-items: center;
    font-size: 18px;
    transition: color 0.2s var(--ease), background 0.2s var(--ease);
  }

  button:hover {
    color: var(--ink);
    background: var(--soft);
  }
`

export const SwitchStyled = styled.p`
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 14px;
  text-align: center;
`

export const SwitchLinkStyled = styled(NavLink)`
  color: var(--accent);
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`
