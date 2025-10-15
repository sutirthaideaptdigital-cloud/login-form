import React from 'react';
import '../App.css';
import heroImage from "../assets/images/LogoA4-Black-1.png";
import productimg01 from "../assets/images/Logo650_200px-2.jpg";
import 'bootstrap/dist/css/bootstrap.min.css';

function Userdashboard() {
  return (
    <>
      {/* hero sec */}
      <div className="hero-sec py-4 py-sm-5 pb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6 col-sm-12">
                <div className="text-center">
                    <img src={productimg01} alt=""/>
                </div> 
            </div>
             <div className="col-lg-6 col-md-6 col-sm-12">
                   <div className="product-desc text-center">
                     <div className="product-title text-white pb-4">Haldiram</div>
                      <div className="row mb-4">
                        <div className="col-lg-4 col-md-4 col-sm-12">
                           <div className="product-desc-content">
                             <div className="product-sm-title text-white">Client</div>
                             <div className="text-common text-white">ITC</div>
                           </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                          <div className="product-desc-content">
                             <div className="product-sm-title text-white">Industry</div>
                             <div className="text-common text-white">FMCG</div>
                           </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="product-desc-content">
                             <div className="product-sm-title text-white">Category</div>
                             <div className="text-common text-white text-white">Digital Learning</div>
                           </div>
                        </div>
                      </div>
                      <div className="text-common text-white pb-4">ITC is one of India’s foremost private sector companies and a diversified conglomerate with businesses spanning Fast Moving Consumer Goods, Hotels, Paperboards and Packaging, Agri Business and Information Technology. Over the last decade, ITC’s new Consumer Goods businesses have established a vibrant portfolio of 25+ world-class Indian brands that create and retain value in India. ITC’s world-class FMCG brands, including Aashirvaad, Sunfeast, Yippee!, Bingo!, B Natural, ITC Master Chef, Fabelle, Sunbean, Fiama, Engage, Vivel, Savlon, Classmate, Paperkraft, Mangaldeep, Aim and others have garnered encouraging consumer franchise within a short span of time.</div>
                      <div className="product-btn"><a href="https://www.ideaptdigital.com/project/aarambh/" className="common-btn">View More</a></div>
                    </div> 
                </div>
          </div>  
        </div>
      </div>

      <div className="next-sec py-4 py-sm-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6 col-sm-12 order-md-2">
                <div className="text-center">
                    <img src={productimg01} alt=""/>
                </div> 
            </div>
             <div className="col-lg-6 col-md-6 col-sm-12">
                   <div className="product-desc text-center">
                     <div className="product-title text-white pb-4">Haldiram</div>
                      <div className="row mb-4">
                        <div className="col-lg-4 col-md-4 col-sm-12">
                           <div className="product-desc-content">
                             <div className="product-sm-title text-white">Client</div>
                             <div className="text-common text-white">ITC</div>
                           </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                          <div className="product-desc-content">
                             <div className="product-sm-title text-white">Industry</div>
                             <div className="text-common text-white">FMCG</div>
                           </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="product-desc-content">
                             <div className="product-sm-title text-white">Category</div>
                             <div className="text-common text-white text-white">Digital Learning</div>
                           </div>
                        </div>
                      </div>
                      <div className="text-common text-white pb-4">ITC is one of India’s foremost private sector companies and a diversified conglomerate with businesses spanning Fast Moving Consumer Goods, Hotels, Paperboards and Packaging, Agri Business and Information Technology. Over the last decade, ITC’s new Consumer Goods businesses have established a vibrant portfolio of 25+ world-class Indian brands that create and retain value in India. ITC’s world-class FMCG brands, including Aashirvaad, Sunfeast, Yippee!, Bingo!, B Natural, ITC Master Chef, Fabelle, Sunbean, Fiama, Engage, Vivel, Savlon, Classmate, Paperkraft, Mangaldeep, Aim and others have garnered encouraging consumer franchise within a short span of time.</div>
                      <div className="product-btn"><a href="https://www.ideaptdigital.com/project/aarambh/" className="common-btn">View More</a></div>
                    </div> 
                </div>
          </div>  
        </div>
      </div>
    </>
  );
}

export default Userdashboard;