import * as SC from './about.styled'

export const About = () => {
   return <SC.PageStyled>
      <SC.KickerStyled>About us</SC.KickerStyled>
      <SC.TitleStyled>Shopping, made <em>simple.</em></SC.TitleStyled>
      <SC.LeadStyled>
         Socket Market is an online marketplace where clothes, accessories and electronics live side by side —
         so you can find what you need without jumping between ten different stores.
      </SC.LeadStyled>

      <SC.FeaturesStyled>
         <li><strong>Curated catalog</strong>Products are grouped into clear categories with photos, ratings and honest descriptions.</li>
         <li><strong>Fast checkout</strong>Add items to your cart in one click and see the total, shipping included, before you pay.</li>
         <li><strong>Your account</strong>Keep your profile, avatar and cart in one place and pick up where you left off.</li>
      </SC.FeaturesStyled>

      <h2>Our story</h2>
      <p>
         Socket Market started as a simple idea: a shop should feel calm. No flashing banners, no endless pop-ups —
         just good products, clear prices and a cart that remembers what you picked.
      </p>
      <p>
         Every product page shows the rating, reviews count, shipping and return information up front,
         so you know exactly what you are getting before you add it to your cart.
      </p>

      <h2>What we offer</h2>
      <ul>
         <li><strong>Men's and women's clothing</strong> — everyday shirts, dresses and essentials.</li>
         <li><strong>Jewelry and watches</strong> — accessories that finish the look.</li>
         <li><strong>Electronics</strong> — phone accessories and gadgets for every day.</li>
         <li><strong>Free shipping</strong> on orders over $50 and easy returns.</li>
      </ul>

      <h2>About this project</h2>
      <p>
         Socket Market is a portfolio project built with React, Redux Toolkit, RTK Query and styled-components,
         with a Node.js backend for accounts. Product data comes from the public DummyJSON API,
         and no real payments are processed.
      </p>
      <p>
         Questions or ideas? Reach out on <a href="https://github.com/Sanchi-doc" target="_blank" rel="noreferrer">GitHub</a> or{' '}
         <a href="https://www.linkedin.com/in/oleksandr-babichenko-471a103a7/" target="_blank" rel="noreferrer">LinkedIn</a>.
      </p>

      <SC.CtaStyled to="/">Start shopping →</SC.CtaStyled>
   </SC.PageStyled>
}
