import React from "react";
import { Link } from "react-router-dom";
import Herosection from "./HeroSection";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import { IoLocationSharp } from "react-icons/io5";
import { BsDot } from "react-icons/bs";


const Home = () => {
  return (
    <div>
      <Navbar />
      <Herosection />
      <div className="main-body">
        <Sidebar />
        <div className="main-content">
          <Link to="#" className="card purple">
          <img src="icons8-search-100.png" alt="" 
          className="search" />
           Niche Intelligence
          </Link>

          <Link to="#" className="card green">
         <img src="icons8-laptop-96.png" alt="" 
         className="laptop"/>
            Apply for Job
          </Link>

          <Link to="#" className="card green">
          <img src="icons8-cash-100.png" alt="" 
          className="cash"/>
            How to Sell
          </Link>

          <Link to="#" className="card purple">
          <img src="icons8-cart-100.png" alt="" 
          className="cart"/>
            How to Buy
          </Link>
        </div>
     </div>

      <div className="Trending">
        <h3 className="ads">Trending ads</h3>
        <div className="main-body">
        <div className="section">
          <Link to="#" className="cars" >
           <img src="car.webp" alt="" className="web" />
          <h4 className="money"> ₦23,700,000</h4>
           <h4 className="toy">Toyota Tacoma Double Cab 4x2 .7L 4-CYL. 4-</h4>
            <BsDot className="dotIcon"></BsDot>
            <span className="info">2.7L Hilux Engine</span>
             <BsDot className="dotIcon"></BsDot>
             <span className="info">Double Cabin</span>
             <BsDot className="dotIcon"></BsDot>
             <span className="info">Rearview Camera</span>
             <BsDot className="dotIcon"></BsDot>
              <span className="info">Fabric Interior</span>
              <BsDot className="dotIcon"></BsDot>
              <span className="info">Front Cupholder</span>
              <BsDot className="dotIcon"></BsDot>
              <span className="info">....</span>
<br />
            <IoLocationSharp className="icon" />
            <span className="lag">Lagos, Magado</span><br />
            <button className="button">Foreign Used</button>
            <button className="but">Automa</button>
            <img src="gold-medal (1).png" alt="" className="img" />
        </Link>


<Link className="carss">
<img src="" alt="" className="webs" />
<div className="me">
<h4 className="money">₦24,500,000</h4>
<h4 className="toy">Toyota Tacoma Double Cab 4x2 PreRunner</h4>
<span className="info">Toyota Tacoma Prerunner 2013 Blue</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Lekki</span><br />
            </div>
            <button className="buttons">Foreign Used</button>
            <button className="buts">Automa</button>
           <img src="icons8-crown-48.png" alt="" className="img" />
</Link>

<Link className="Cars">
<img src="" alt="" className="webs" />

<div className="men">
<h4 className="money">₦22,000,000</h4>
<h4 className="toy">Toyota Tacoma 2013 silver</h4>
<span className="info">Very Clean Accident Free Tacoma Pre runner 4*2, V6 engine with 5 speed Automatic Transmission...</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Ogba</span><br />
            </div>
            <button className="Buttons">Foreign Used</button>
            <button className="Buts">Automa</button>
           <img src="icons8-diamond-30.png" alt="" className="imG" />
</Link>

<Link className="cArs">
<img src="" alt="" className="web" />
<div className="mEn">
 <h4 className="money"> ₦25,000,000</h4>
           <h4 className="toy">Toyota Hilux 2014 white</h4>
           <span className="info">Toyota Hilux diesel 2014 model manual transmission 4x4 (auxiliary) shell spec with all accessories...</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Kosfe</span><br />


             <button className="button">Local Used</button>
            <button className="but">Manual</button>
            <img src="icons8-diamond-30.png" alt="" className="img" />
            </div>
</Link>

<Link className="CARs">
<img src="" alt="" className="web" />
<div className="mE">
  <h4 className="money">₦28,500,000</h4>
  <h4 className="toy">Toyota Tacoma Limited 2017 Black</h4>
  <span className="info">2017 Toyota Tacoma Foreign Used With Low Mileage and excellent condition leather seats sunproof...</span>

   <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Apapa</span><br />

<button className="button">Foreign Used</button>
            <button className="but">Automat</button>
            <img src="icons8-diamond-30.png" alt="" className="Img" />
</div>
</Link>

<Link className="CarS">
<img src="" alt="" className="webs" />

<div className="menss">
<h4 className="money">₦24,300,000</h4>
<h4 className="toy">Toyota Tacoma PreRunner V6 4dr</h4>
<span className="info">Fresh import, january 2026 With clean records</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Ojodu</span><br />
            </div>
            <button className="button">Foreign Used</button>
            <button className="but">Automa</button>
           <img src="gold-medal (1).png" alt="" className="img" />

</Link>


<Link className="cARs">
<img src="" alt="" className="web" />
<div className="mens">
 <h4 className="money"> ₦25,000,000</h4>
           <h4 className="toy">Toyota Tacoma 4dr Access Cab 4WD 6.1 ft.</h4>
           <span className="info">Toyota Tacoma 2015 model black color full option with factory navigation systen reverse camera...</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Apapa</span><br />


             <button className="button">foreign Used</button>
            <button className="but">Automat</button>
            <img src="icons8-crown-48.png" alt="" className="iMg" />
            </div>
</Link>


<Link className="CARS">
<img src="" alt="" className="web" />
<div className="mE">
  <h4 className="money">₦55,800,000</h4>
  <h4 className="toy">Toyota Tacoma Limited 2017 Black</h4>
  <span className="info">2017 Toyota Tacoma Foreign Used With Low Mileage and excellent condition leather seats sunproof...</span><br />

   <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Apapa</span><br />

<button className="button">Foreign Used</button>
            <button className="but">Automat</button>
            <img src="icons8-diamond-30.png" alt="" className="Img" />
</div>
</Link>

<Link to="#" className="side" >
           <img src="" alt="" className="webss" />
           <div className="menSS">
          <h4 className="money"> ₦27,500,000</h4>
           <h4 className="toy">Toyota Tacoma 4dr Double Cab 2016 Black</h4>
              <span className="info">Tokumbo 2016 tokumbo ust arrived 3 weeks ago for urgent sale Equipped with Factory auto starter....</span>
<br />
            <IoLocationSharp className="icon" />
            <span className="lag">Lagos, Lekki</span><br />
            <button className="button">Foreign Used</button>
            <button className="but">Automa</button>
            <img src="icons8-diamond-30.png" alt="" className="img" />
            </div>
        </Link>

<Link className="sides">
<img src="" alt="" className="webs" />
<div className="mel">
<h4 className="money">₦32,500,000</h4>
<h4 className="toy">Toyota Tacoma 4de Double Cab 2016</h4>
<span className="info">Extremely and super clean Tacoma. Rare color, fully loaded and nothing to fix. just buy and drive.</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Alimosho</span><br />
            </div>
            <button className="buttons">Foreign Used</button>
            <button className="buts">Automa</button>
           <img src="icons8-crown-48.png" alt="" className="img" />
</Link>

<Link className="siDes">
<img src="" alt="" className="Webs" />

<div className="meK">
<h4 className="money">₦25,500,000</h4>
<h4 className="toy">Toyota Tacoma 2014 green</h4>
<span className="info">Super clean Tacoma 2014 100% okay!</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Surule</span><br />
            </div>
            <button className="buttons">Foreign Used</button>
            <button className="buts">Automa</button>
           <img src="icons8-crown-48.png" alt="" className="img" />
</Link>

<Link className="siDEs">
<img src="" alt="" className="weB" />
<div className="MEN">
 <h4 className="money"> ₦42,000,000</h4>
           <h4 className="toy">Toyota Tacoma TRD Off Road V6 4x4</h4>
           <span className="info">Accident Free Toyota Tacoma 2020</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Ajah</span><br />


             <button className="button">Local Used</button>
            <button className="but">Manual</button>
            <img src="icons8-sparkles-48.png" alt="" className="img" />
            </div>
</Link>


<Link className="CARs">
<img src="" alt="" className="web" />
<div className="mE">
  <h4 className="money">₦28,500,000</h4>
  <h4 className="toy">Toyota Tacoma Limited 2017 Black</h4>
  <span className="info">2017 Toyota Tacoma Foreign Used With Low Mileage and excellent condition leather seats sunproof...</span>

   <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Apapa</span><br />

<button className="button">Foreign Used</button>
            <button className="but">Automat</button>
            <img src="icons8-diamond-30.png" alt="" className="Img" />
</div>
</Link>

<Link className="SIDE">
<img src="" alt="" className="webs" />

<div className="menssss">
<h4 className="money">₦62,000,000</h4>
<h4 className="toy">Toyota Tacoma Double Cab 4x4 Long Bed 4.0L</h4>
<span className="info">Fabric with double cabin, automatic transmission,chilling AC, radio with reverse camera, 4x4,v6 engine</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Isolo</span><br />
            </div>
            <button className="button">Foreign Used</button>
            <button className="but">Automa</button>
           <img src="gold-medal (1).png" alt="" className="img" />

</Link>


<Link className="sIde">
<img src="" alt="" className="web" />
<div className="mens">
 <h4 className="money"> ₦24,000,000</h4>
           <h4 className="toy">Toyota Tacoma Double Cab 4x4 4.OL V6 5-</h4>
           <span className="info">Available For Sale (Lagos) 2013/14 Toyota Tacoma (Aux Gear & Double Cabin ) 4 New Tyres, Prenium....</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Ikeja</span><br />


             <button className="button">foreign Used</button>
            <button className="but">Automat</button>
            <img src="icons8-2nd-place-medal-48.png" alt="" className="iMg" />
            </div>
</Link>


<Link className="sidEs">
<img src="" alt="" className="web" />
<div className="mE">
  <h4 className="money">₦55,800,000</h4>
  <h4 className="toy">Toyota Tacoma Limited 2017 Black</h4>
  <span className="info">2017 Toyota Tacoma Foreign Used With Low Mileage and excellent condition leather seats sunproof...</span><br />

   <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Apapa</span><br />

<button className="button">Foreign Used</button>
            <button className="but">Automat</button>
            <img src="icons8-diamond-30.png" alt="" className="Img" />
</div>
</Link>


<Link to="#" className="sidey" >
           <img src="" alt="" className="webss" />
           <div className="menSS">
          <h4 className="money"> ₦25,500,000</h4>
           <h4 className="toy">Toyota Tacoma 4dr Double Cab 2016 Black</h4>
              <span className="info">Foreign used Toyota Tacoma 2015 model.... Black color on Silver color interior...Cool V6 Engine,...</span>
<br />
            <IoLocationSharp className="icon" />
            <span className="lag">Lagos, Apapa</span><br />
            <button className="button">Foreign Used</button>
            <button className="but">Automa</button>
            <img src="icons8-diamond-30.png" alt="" className="img" />
            </div>
        </Link>

<Link className="sides">
<img src="" alt="" className="webs" />
<div className="mel">
<h4 className="money">₦32,500,000</h4>
<h4 className="toy">Toyota Tacoma 4de Double Cab 2016</h4>
<span className="info">Extremely and super clean Tacoma. Rare color, fully loaded and nothing to fix. just buy and drive.</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Alimosho</span><br />
            </div>
            <button className="buttons">Foreign Used</button>
            <button className="buts">Automa</button>
           <img src="icons8-sparkles-48.png" alt="" className="img" />
</Link>

<Link className="Sides">
<img src="" alt="" className="Webs" />

<div className="meKK">
<h4 className="money">₦45,500,000</h4>
<h4 className="toy">Toyota Tacoma 2019 Gray</h4>
<span className="info">First body Keyless thumbstart with accident free body. its 4 by 4 and is....  Extremely and super clean Tacoma Rare color, fully loaded and nothing to fix. just buy and drive</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Surule</span><br />
            </div>
            <button className="buttons">Foreign Used</button>
            <button className="buts">Automa</button>
           <img src="icons8-crown-48.png" alt="" className="img" />
</Link>

<Link className="siDES">
<img src="" alt="" className="weB" />
<div className="MESN">
 <h4 className="money"> ₦35,000,000</h4>
           <h4 className="toy">Lexus RX 350 AWD 2017 BLack</h4>
           <span className="info">Nearly used rx 350 Clean in and out Less than 1 year used with single owner Available for sale</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Amuwo-Odofin</span><br />


             <button className="button">Foreign Used</button>
            <button className="but">Manual</button>
            <img src="gold-medal (1).png" alt="" className="img" />
            </div>
</Link>

<Link className="sie">
<img src="" alt="" className="web" />
<div className="Man">
  <h4 className="money">₦20,800,000</h4>
  <h4 className="toy">Toyota Sienna XLE Premium 8-Passenger</h4>
  <span className="info">Very clean 2015 Sienna Xle thumbstart with sound engine and gear, custom duty paid</span><br />

   <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Amuwo-Odofin</span><br />


             <button className="button">Foreign Used</button>
            <button className="but">Automa</button>
              <img src="icons8-crown-48.png" alt="" className="img" />
</div>
</Link>



<Link className="off">
<img src="" alt="" className="webs" />
<div className="Ms">
<h4 className="money">₦24,500,000</h4>
<h4 className="toy">Toyota Tacoma TRD OFF Road 2019 Blue</h4>
<span className="info">Total accident free Toyota Tacoma 2019 model Rust free, with thumb start, navigation,...</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Ikotun/Igando</span><br />
            </div>
            <button className="buttons">Foreign Used</button>
            <button className="buts">Automa</button>
           <img src="icons8-diamond-30.png" alt="" className="img" />
</Link>


<Link className="sime">
<img src="" alt="" className="web" />
<div className="Man">
 <h4 className="money"> ₦25,500,000</h4>
           <h4 className="toy">Honda CR-V 2018 Blue</h4>
           <span className="info">Fully loaded, non accidented selling cheap, best price</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Amuwo-Odofin</span><br />


             <button className="button">Foreign Used</button>
            <button className="but">Manual</button>
            <img src="icons8-diamond-30.png" alt="" className="img" />
            </div>
</Link>


<Link className="sime">
<img src="" alt="" className="web" />
<div className="Man">
 <h4 className="money"> ₦25,500,000</h4>
           <h4 className="toy">Honda CR-V 2018 Blue</h4>
           <span className="info">Fully loaded, non accidented selling cheap, best price</span><br />


            <IoLocationSharp className="icon" />
            <span className="lage">Lagos, Amuwo-Odofin</span><br />


             <button className="button">Foreign Used</button>
            <button className="but">Manual</button>
            <img src="icons8-diamond-30.png" alt="" className="img" />
            </div>
</Link>
     </div>
      </div>
       </div>


<div className="footer">
  
</div>
    </div>
  );
};

export default Home;
