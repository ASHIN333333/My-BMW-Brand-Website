
import React, { useEffect, useRef } from 'react';
import './Home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebook,
  faInstagram,
  faYoutube,
  faLinkedin,
  faXTwitter
} from '@fortawesome/free-brands-svg-icons';
import Gallery from '../Componets/Gallery';

const FadeInSection = ({ children }) => {
  const domRef = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    });
    observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="fade-in-section" ref={domRef}>
      {children}
    </div>
  );
};



const Home = () => {
  return (
    
    
    <div>

       <FadeInSection>
  <section className="hero-banner">
    <div className="hero-content">
      <h1>50 YEARS OF BMW</h1>
      <p>Innovation. Performance. Legacy.</p>
      <button>Check More</button>
    </div>
  </section>
</FadeInSection>

   <section className='home-container'>
      <FadeInSection>
        <section className="section-grey">
          <h1>50 YEARS</h1>
          <button>Discover now</button>
          <p>Find your BMW. Find a new car.</p>
          <button>Search now</button>
          <p>Book a test drive.</p>
          <button>Request a test drive</button>
          <p>Build your own.</p>
          <button>Configure & Price</button>
        </section>
      </FadeInSection>
          <Gallery/>

      <FadeInSection>
        <section className="sectione">
          <h2>THE NEW</h2>
          <h1>2</h1>
          <p>LEAVE BORING BEHIND.</p>
          <button>Skip Boring</button>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="section-light">
          <img
            src="https://www.apple.com/v/iphone-17-pro/a/images/overview/cameras/lenses/pro_camera_system_v02_statics_endframe__hwtzkm6umyaa_xlarge.jpg"
            alt="BMW X7"
            className="full-img"
          />
          <h2>LUXURY. FAST. FORWARD.</h2>
          <h3>THE BMW 7 RANGE.</h3>
          <button>Discover now</button>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="section">
          <h2>THE ALL-NEW</h2>
          <h1>X3</h1>
          <p>MASTER EVERY MOMENT.</p>
          <button>Discover now</button>
        </section>
      </FadeInSection>
         
         <FadeInSection>
  <section className="section-gallery">
    <h2>BMW Design Highlights</h2>
    <div className="gallery-grid">
      <img src="https://bmw.scene7.com/is/image/BMW/g90_technology_m-head-up-display:3to2?fmt=webp&wid=2560&hei=1707" alt="Detail 1" />
      <img src="https://bmw.scene7.com/is/image/BMW/g90_technology_m-specific-i-drive:3to2?fmt=webp&wid=1024&hei=683" alt="Detail 2" />
      <img src="https://bmw.scene7.com/is/image/BMW/g90_technology_m-modes:3to2?fmt=webp&wid=1024&hei=683" alt="Detail 3" />
      <img src="https://bmw.scene7.com/is/image/BMW/g70-bev_interior_fond-entertainment:3to2?fmt=webp&wid=1024&hei=683" alt="Detail 4" />
    </div>
  </section>
</FadeInSection>

<FadeInSection>
  <section className="section-full-bg">
    <div className="overlay-content">
      <h2>Momentum by Numbers</h2>
      <p>128 Projects • 42 Clients • 18 Awards • 12 Countries</p>
      <button>Explore More</button>
    </div>
  </section>
</FadeInSection>

      

      <FadeInSection>
        <section className="section-bg2">
          <h1>Explore the new BMW i8</h1>
          <button>Discover</button>
        </section>
      </FadeInSection>

      <FadeInSection>
  <section className="section-gallery-hover">
    <h2>BMW Gallery Showcase</h2>
    <div className="gallery-hover-grid">
      <div className="gallery-item">
        <img src="https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331c9Nv2Z7d5yKlHS9amvhz25GaRhj5sgXAOHCrmg0VoWNekx%25AkbH8cLV04MOhFUbKKoagd14fXw1j6UmmlDWLfV91KVZ0pEuTQLTKs8VNP05PYrEobH84lNHCY4sNpqIzL5aUqTJIsI7fL3uBrBC2JdSeZeq7uzVMRMWMSkNh5ZkyVA0ogRwlNF4Hv5AR0Kc%252g854WxfjvUqcP81D36GxbUEqdb189GsLz90UiprJkT7Gw6ZuA8JptYRSFUW67m5VKvxYCygN6uQmlTv0YGCyX324mXVTQdjcyUh3azDxT7ddnkq83MxzOALUd7SkIFJGz0rABKupkIJFeWS6xwBKMPVY8%25MWhbNmUfjPo90yG1cbHi4TpWq9%25wc3lkMiftxdXrWw178zQZLtECUkaRu7slGAnV%25CrXpFOnYlZQ6KIqSXRaYWBHLQ5nmPe%25YagOybLKsnvIT9JtZO2B3iu8IIjedwS73BDMztM%25Qeqhk7hXaMLoACo6ThJHFlH4pou%25KX%25a8HSfWQfnz%25V1Pa1SyfNEbn4Hb10s9OcNhE4riIx0RscCdFHmhFUsxuvagdIhceJnTNB9uo4O2kvfMhoId4ly5oszKu0wsPox9syh3b4gZqmazOSCmXz4RjayVFbYCjTnULB9u4RKwcJeho" alt="BMW M5" />
        <div className="overlay">
          <h3>BMW M5</h3>
          <p>High-performance luxury sedan with precision engineering.</p>
        </div>
      </div>
      <div className="gallery-item">
        <img src="https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331cqgv2Z7d%25i02uCaY3MuO2keH8hSId4MwVR2BDFIwoBaekxW7dnutswTptB25DDyemQpSVqIbJK7eRUQN14RIWwxEavqfNw9zKPbuDShtfo3b2YIqdRMA8oEX0GshFWPkIVhgRC65w8jXU8mlDmA1cuSKVZKCdfMWhcyvQFLalZyS4iqb4glR%25IzOSAoUnpkJE%2558tYCjgkRCzugnRLfbc1eKDfNEbnQrX10s9OaZ9E4riInRLscZwBLnUrxRteJfgZ857Mu8IRUgChSrP5GvloVN0gp2XHNaDv6jQ%250nP2YDafvuLjmqn125FDyLOEjgmqTJIsDTCL3uBrq5PJdSeZLgauzVMRJmSSkNh5upDVA0ogSbGNF4HvVy10Kc%252NU54Wxfj0G4cP81D4WWxbUEqcdw89GsLxzHUiprJ8kUGw6ZuUm4ptYRSDdw67m5Vq4TYCygNLaWmlTv0J6NyX324uYiTQdjcFI63azDxKBEdnkq8WerzOALUPR%25kIFJGb5gABKup9HaFeWS6i9NKMPVYwXsWhbNmtQVPo90ys6IbHi4Trze9%25wc3ZeeiftxdRLww178z53utECUkgp07slGAl9CCrXpFXPDlZQ6KQhfXRaYWabLQ5nmPn9UagOybO54nvIT9jlOO2B3iD0VIjedwq2XBDMztLjoeqhk7JDiMLoACP5KhJPR9Y7vmZ7dlByw" alt="BMW i8" />
        <div className="overlay">
          <h3>BMW i8</h3>
          <p>Futuristic hybrid sports car with iconic scissor doors.</p>
        </div>
      </div>
      <div className="gallery-item">
        <img src="https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331cqgv2Z7d%25i02uCaY3MuO2keH8hSId4MwjEVBDFIwoBaekxW7dnutswTptB25DDyemQpSVqIbJK7eRUQN14RIWwxEavqfNw9zKPbuDShtsoo12YIqdRMA8oEX0GshFWPkIVhgRC65w8jXU8mlDmA1cuSKVZKpEb2WhcyvQFLalZyS4iqb4glR%25IzOSAoUnpkJE%2558tYCjgkRCzChCmE5GvloMjegp2XHhDXv6jQ%25oq12YDafHL2jmqn1%25JcDyLOEx%25dqTJIs8vSL3uBrU2PJdSeZGgAuzVMRpXcSkNh56JRVA0ogYuyNF4HvmfL0Kc%252y194Wxfj0p%25cP81D4vixbUEqcNX89GsLx0bUiprJ8iyGw6ZuUNnptYRSG0b67m5Vp4EYCygN69omlTv0YhwyX324mOzTQdjcyB73azDxTeddnkq83MbzOALUdh8kIFJGz0rABKupkb8FeWS6ABoKMPVYFeSWhbNmKMMPo90yWafbHi4TPnu9%25wc3bO9iftxd9CKw178zmaftECUkyKX7slGAT5GCrXpF3gBlZQ6KdvZXRaYWzC4Q5nmPej7agOybMD4nvIT9hqxO2B3ioUVIjedwHGpBDMzt%25SQeqhk7fVeMLoAC1fKhJHFlExpou%25KXsg8HSfWQrvK%25V1Pa8lqfNEbnUBJ10s9OGJJE4riIpzsscZwB67irxRteYCPZ857MmlqRUgChgE55Gvlovfdgp2XH2Vcv6jQ%25j1k2YDafDE7jmqn1qY9DyLOELFUqTJIsdvLL3uBrz9PJdSeZk32uzVMRAd0SkNh5FzrVA0og1mLNF1Ysa5Tn65evuOZ" alt="BMW X7" />
        <div className="overlay">
          <h3>BMW X7</h3>
          <p>Luxury SUV with spacious interior and bold presence.</p>
        </div>
      </div>
    </div>
  </section>
</FadeInSection>


      <FadeInSection>
        <section className="section-offwhite">
          <h1>iX1 LONG WHEELBASE</h1>
          <p>DOMINATE EVERYDAY. YOUR WAY.</p>
          <button>Know more</button>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="section">
          <h2>BMW Special Offers</h2>
          <p>
            Monthly EMI starting from Rs.38,422*/Month. Check Out similar BMW finance offers available across the BMW range.
          </p>
          <button>Know more</button>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="section-light">
          <img src="https://www.bmw.in/content/dam/bmw/common/images/logo-icons/BMW/BMW_White_Logo.svg.asset.1670245093434.svg" alt="MyBMW Logo" className="logo-small" />
          <p>Stay up to date with the latest news from BMW</p>
          <button>Sign up</button>
        </section>
      </FadeInSection>
      
      <section className="hero-section">
        <h1>HIGHLIGHTS OF THE BMW X1</h1>
        <p>Explore the future of driving.</p>
      </section>
        

 


      <FadeInSection>
  <section className="section-why-bmw">
    <h2>Why Choose BMW?</h2>
    <p>Performance, luxury, innovation, and unmatched driving experience.</p>
    <div className="circle-gallery">
      <div className="circle-item">
        <img src="https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/m-series/xm/2022/bmw-xm-overview/jcr:content/par/multicontent_cb72/tabs/multicontenttab_fbe__596110073/items/smallteaser_7352/image.transform/smallteaser/image.1706176282626.jpg" alt="Precision Engineering" />
        <div className="circle-label">Precision Engineering</div>
      </div>
      <div className="circle-item">
        <img src="https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/m-series/xm/2022/bmw-xm-overview/jcr:content/par/multicontent_cb72/tabs/multicontenttab_fbe__596110073/items/smallteaser_74cf/image.transform/smallteaser/image.1670319193113.jpg" alt="Luxury Interiors" />
        <div className="circle-label">Luxury Interiors</div>
      </div>
      <div className="circle-item">
        <img src="https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/m-series/xm/2022/bmw-xm-overview/jcr:content/par/multicontent_cb72/tabs/multicontenttab_fbe__596110073/items/smallteaser_9e83/image.transform/smallteaser/image.1670420347167.jpg" alt="Innovative Tech" />
        <div className="circle-label">Innovative Tech</div>
      </div>
      <div className="circle-item">
        <img src="https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/m-series/xm/2022/bmw-xm-overview/jcr:content/par/multicontent_5254/tabs/multicontenttab_b10d/items/smallteaser_dd8e/image.transform/smallteaser/image.1663800930128.jpg" alt="Dynamic Performance" />
        <div className="circle-label">Dynamic Performance</div>
      </div>
      <div className="circle-item">
        <img src="https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/m-series/xm/2022/bmw-xm-overview/jcr:content/par/multicontent_5254/tabs/multicontenttab_b10d/items/smallteaser_624e/image.transform/smallteaser/image.1663800930052.jpg" alt="Timeless Design" />
        <div className="circle-label">Timeless Design</div>
      </div>
    </div>
  </section>
</FadeInSection>






      <FadeInSection>
        <section className="section-bg1">
          <h1>Explore the new BMW i8</h1>
          <button>Discover</button>
        </section>
      </FadeInSection>

      <FadeInSection>
        <footer className="footer">
          <section className="frut">
        
          </section>




          <div className="footer-follow">
            <p>Follow us:</p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faFacebook} className="icon facebook" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faInstagram} className="icon instagram" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faYoutube} className="icon youtube" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faLinkedin} className="icon linkedin" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faXTwitter} className="icon twitter" />
              </a>
            </div>
          </div>

          <div className="footer-small-text">
            <p>© BMW AG 2025</p>
            <p>Legal Disclaimer / Privacy Policy / Cookie Policy / Contact Us</p>
          </div>
        </footer>
      </FadeInSection>
      </section>
    </div>
  );
};

export default Home;
