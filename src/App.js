import './App.css';
import logo from './images/MegaMart.png';
import menuIcon from './images/list.png';
import searchIcon from './images/Search.png';
import cartIcon from './images/Buy.png';
import searchBar from './images/Rectangle 4.png';
import userIcon from './images/Rectangle 3.png';
import watchImg from './images/image 2.png';
import phone1 from './images/image 3.png';
import phone2 from './images/image 3-1.png';
import phone3 from './images/image 3-2.png';
import phone4 from './images/image 3-3.png';
import phone5 from './images/image 3-4.png';
import catMobile from './images/image 31.png';
import catCosmetics from './images/image 3-11.png';
import catElectronics from './images/Ellipse 41.png';
import catFurniture from './images/image 4.png';
import catWatches from './images/image 5.png';
import catDecor from './images/image 6.png';
import catAccessories from './images/image 7.png';
import brandIphone from './images/Group 50.png';
import brandRealme from './images/Group 51.png';
import brandXiaomi from './images/Group 52.png';
import dailyGroceries from './images/41624-7-groceries-hd-download-hd-png 1.png';
import dailyVegetables from './images/54018-9-grocery-free-hq-image 2.png';
import dailyFruits from './images/pngegg 1.png';
import dailyStrawberry from './images/23410-4-strawberry-photo 1.png';
import dailyMango from './images/22136-3-mango-fruit 1.png';
import dailyCherry from './images/35763-7-cherry-fruit-file 1.png';
import storeBadges from './images/Group 200.png';
import footerBall from './images/Mask group.png';
import whatsappIcon from './images/ant-design_whats-app-outlined.png';
import callIcon from './images/Call.png';

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="wrap header-inner">
          <button className="menu-btn" type="button" aria-label="menu">
            <img src={menuIcon} alt="" />
          </button>

          <img className="logo-img" src={logo} alt="MegaMart" />

          <div className="search" style={{ backgroundImage: `url(${searchBar})` }}>
            <input type="text" placeholder="Search essentials, groceries and more..." />
            <img className="search-ico" src={searchIcon} alt="" />
          </div>

          <div className="header-actions">
            <span>
              <img src={userIcon} alt="" />
              Sign Up/Sign In
            </span>
            <span>
              <img src={cartIcon} alt="" />
              Cart
            </span>
          </div>
        </div>
      </header>

      <nav className="nav">
        <div className="wrap nav-inner">
          <a className="nav-active" href="#groceries">Groceries</a>
          <a href="#fruits">Premium Fruits</a>
          <a href="#home">Home & Kitchen</a>
          <a href="#fashion">Fashion</a>
          <a href="#electronics">Electronics</a>
          <a href="#beauty">Beauty</a>
          <a href="#improve">Home Improvement</a>
          <a href="#sports">Sports, Toys & Luggage</a>
        </div>
      </nav>

      <main>
        <section className="wrap hero">
          <button className="arrow arrow-left" type="button">‹</button>
          <div className="hero-text">
            <p>Best Deal Online on smart watches</p>
            <h1>SMART WEARABLE.</h1>
            <h2>UP to 80% OFF</h2>
          </div>
          <img className="hero-img" src={watchImg} alt="smart watch" />
          <button className="arrow arrow-right" type="button">›</button>
        </section>

        <section className="wrap block">
          <div className="block-head">
            <h3>Grab the best deal on <span>Smartphones</span></h3>
            <a href="#phones">View All</a>
          </div>
          <div className="cards cards-5">
            <article className="card">
              <div className="badge">56%<br />OFF</div>
              <img src={phone1} alt="Galaxy S22 Ultra" />
              <h4>Galaxy S22 Ultra</h4>
              <p className="price">₹32999 <s>₹74999</s></p>
              <p className="save">Save - ₹32999</p>
            </article>
            <article className="card">
              <div className="badge">56%<br />OFF</div>
              <img src={phone2} alt="Galaxy M13" />
              <h4>Galaxy M13 (4GB | 64 GB)</h4>
              <p className="price">₹10499 <s>₹14999</s></p>
              <p className="save">Save - ₹4500</p>
            </article>
            <article className="card">
              <div className="badge">56%<br />OFF</div>
              <img src={phone3} alt="Galaxy M33" />
              <h4>Galaxy M33 (4GB | 64 GB)</h4>
              <p className="price">₹16999 <s>₹24999</s></p>
              <p className="save">Save - ₹8000</p>
            </article>
            <article className="card">
              <div className="badge">56%<br />OFF</div>
              <img src={phone4} alt="Galaxy M53" />
              <h4>Galaxy M53 (4GB | 64 GB)</h4>
              <p className="price">₹31999 <s>₹40999</s></p>
              <p className="save">Save - ₹9000</p>
            </article>
            <article className="card">
              <div className="badge">56%<br />OFF</div>
              <img src={phone5} alt="Galaxy S22 Ultra" />
              <h4>Galaxy S22 Ultra</h4>
              <p className="price">₹67999 <s>₹85999</s></p>
              <p className="save">Save - ₹18000</p>
            </article>
          </div>
        </section>

        <section className="wrap block">
          <div className="block-head">
            <h3>Shop From <span>Top Categories</span></h3>
            <a href="#categories">View All</a>
          </div>
          <div className="categories">
            <div className="category">
              <img src={catMobile} alt="Mobile" />
              <p>Mobile</p>
            </div>
            <div className="category">
              <img src={catCosmetics} alt="Cosmetics" />
              <p>Cosmetics</p>
            </div>
            <div className="category">
              <img src={catElectronics} alt="Electronics" />
              <p>Electronics</p>
            </div>
            <div className="category">
              <img src={catFurniture} alt="Furniture" />
              <p>Furniture</p>
            </div>
            <div className="category">
              <img src={catWatches} alt="Watches" />
              <p>Watches</p>
            </div>
            <div className="category">
              <img src={catDecor} alt="Decor" />
              <p>Decor</p>
            </div>
            <div className="category">
              <img src={catAccessories} alt="Accessories" />
              <p>Accessories</p>
            </div>
          </div>
        </section>

        <section className="wrap block">
          <div className="block-head">
            <h3>Top <span>Electronics Brands</span></h3>
            <a href="#brands">View All</a>
          </div>
          <div className="brands">
            <img src={brandIphone} alt="IPHONE UP to 80% OFF" />
            <img src={brandRealme} alt="REALME UP to 80% OFF" />
            <img src={brandXiaomi} alt="XIAOMI UP to 80% OFF" />
          </div>

        </section>

        <section className="wrap block">
          <div className="block-head">
            <h3><span>Daily Essentials</span></h3>
            <a href="#daily">View All</a>
          </div>
          <div className="cards cards-6">
            <article className="daily">
              <img src={dailyGroceries} alt="Daily Essentials" />
              <h4>Daily Essentials</h4>
              <p>UP to 50% OFF</p>
            </article>
            <article className="daily">
              <img src={dailyVegetables} alt="Vegetables" />
              <h4>Vegetables</h4>
              <p>UP to 50% OFF</p>
            </article>
            <article className="daily">
              <img src={dailyFruits} alt="Fruits" />
              <h4>Fruits</h4>
              <p>UP to 50% OFF</p>
            </article>
            <article className="daily">
              <img src={dailyStrawberry} alt="Strawberry" />
              <h4>Strawberry</h4>
              <p>UP to 50% OFF</p>
            </article>
            <article className="daily">
              <img src={dailyMango} alt="Mango" />
              <h4>Mango</h4>
              <p>UP to 50% OFF</p>
            </article>
            <article className="daily">
              <img src={dailyCherry} alt="Cherry" />
              <h4>Cherry</h4>
              <p>UP to 50% OFF</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img className="footer-ball" src={footerBall} alt="" />
        <div className="wrap footer-grid">
          <div>
            <div className="logo logo-light">
              <span className="logo-mark light">M</span>
              MegaMart
            </div>
            <p className="footer-title">Contact Us</p>
            <p className="contact-line">
              <img src={whatsappIcon} alt="" />
              <span>Whats App<br />+1 202-918-2132</span>
            </p>
            <p className="contact-line">
              <img src={callIcon} alt="" />
              <span>Call Us<br />+1 202-918-2132</span>
            </p>
            <p className="footer-title">Download App</p>
            <img className="stores-img" src={storeBadges} alt="App Store and Google Play" />
          </div>

          <div>
            <p className="footer-title">Most Popular Categories</p>
            <ul>
              <li>Staples</li>
              <li>Beverages</li>
              <li>Personal Care</li>
              <li>Home Care</li>
              <li>Baby Care</li>
              <li>Vegetables & Fruits</li>
              <li>Snacks & Foods</li>
              <li>Dairy & Bakery</li>
            </ul>
          </div>

          <div>
            <p className="footer-title">Customer Services</p>
            <ul>
              <li>About Us</li>
              <li>Terms & Conditions</li>
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>E-waste Policy</li>
              <li>Cancellation & Return Policy</li>
            </ul>
          </div>
        </div>
        <p className="copy">© 2022 All rights reserved. Reliance Retail Ltd.</p>
      </footer>
    </div>
  );
}

export default App;
