import { NavLink } from 'react-router-dom'
import * as SC from '../About/about.styled'

const UPDATED = 'November 30, 2026'

export const PrivacyPolicy = () => {
    return <SC.PageStyled>
        <SC.KickerStyled>Legal</SC.KickerStyled>
        <SC.TitleStyled>Privacy <em>policy</em></SC.TitleStyled>
        <SC.MetaStyled>Last updated: {UPDATED}</SC.MetaStyled>
        <SC.LeadStyled>
            Your privacy matters to us. This policy explains what information Socket Market collects,
            why we collect it and what choices you have.
        </SC.LeadStyled>

        <h2>1. Information we collect</h2>
        <ul>
            <li><strong>Account details</strong> — your name, email address and password when you create an account. Passwords are stored only in encrypted (hashed) form.</li>
            <li><strong>Profile photo</strong> — the avatar you choose to upload in your cabinet.</li>
            <li><strong>Cart contents</strong> — the products you add to your cart, stored in your browser's local storage.</li>
            <li><strong>Session token</strong> — a token saved in your browser that keeps you signed in.</li>
        </ul>
        <p>We do not collect payment card details, and we do not use advertising or tracking cookies.</p>

        <h2>2. How we use your information</h2>
        <ul>
            <li>To create and manage your account and let you sign in.</li>
            <li>To show your name and avatar in your cabinet.</li>
            <li>To remember your cart between visits.</li>
            <li>To keep the service secure and fix problems.</li>
        </ul>

        <h2>3. Sharing your information</h2>
        <p>
            We do not sell or rent your personal information. Product data is loaded from the public
            DummyJSON API; these requests do not include your personal data.
        </p>

        <h2>4. Data storage and retention</h2>
        <p>
            Account data is kept for as long as your account exists. Cart contents and your session token
            stay in your browser until you sign out, clear your cart or clear your browser data.
        </p>

        <h2>5. Your rights</h2>
        <p>You can at any time:</p>
        <ul>
            <li>view and update your name, email, password and avatar in your <NavLink to="/cabinet">cabinet</NavLink>;</li>
            <li>sign out, which removes the session token from your browser;</li>
            <li>ask us to delete your account and all related data.</li>
        </ul>

        <h2>6. Security</h2>
        <p>
            We use reasonable technical measures to protect your data, including hashed passwords and
            token-based authentication. No method of transmission over the internet is 100% secure,
            so we cannot guarantee absolute security.
        </p>

        <h2>7. Children</h2>
        <p>Socket Market is not intended for children under 13, and we do not knowingly collect their data.</p>

        <h2>8. Changes to this policy</h2>
        <p>
            We may update this policy from time to time. The date at the top of this page shows when it
            was last changed.
        </p>

        <h2>9. Contact</h2>
        <p>
            Questions about your privacy? Contact us via{' '}
            <a href="https://github.com/Sanchi-doc" target="_blank" rel="noreferrer">GitHub</a> or{' '}
            <a href="https://www.linkedin.com/in/oleksandr-babichenko-471a103a7/" target="_blank" rel="noreferrer">LinkedIn</a>.
        </p>
    </SC.PageStyled>
}
