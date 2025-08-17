import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplayspeed:3000
  };
  return (
    <Slider {...settings}>
      <div>
        <img  src="https://m.media-amazon.com/images/M/MV5BZjllNTdiM2QtYjQ0Ni00ZGM1LWFlYmUtNWY0YjMzYWIxOTYxXkEyXkFqcGc@._V1_.jpg" alt="Pushpa 2: The Rule" />
      </div>
      <div>
       <img src="https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/9214f774284099.5c2a29444db19.png"  alt=" K.G.F: Chapter 2" />
      </div>
      <div>
        <h3 className="s3"><img src="https://www.yashrajfilms.com/images/default-source/home-new/saiyaara-home-mobile.jpg?sfvrsn=764ddecc_3"  alt="" /></h3>
      </div>
      <div>
        <h3><img src="https://www.tallengestore.com/cdn/shop/products/Tenet-ChristopherNolan-Sci-FiCultClassicHollywoodEnglishMoviePoster_3a09d1c0-eb9c-4fbc-ba8e-41489bab0a70.jpg?v=1634645944" alt="" /></h3>
      </div>
      <h3><img src="https://upload.wikimedia.org/wikipedia/en/0/0b/Mufasa_The_Lion_King_Movie_2024.jpeg" alt="" /></h3>
      <div>
        <div>
          <h3><img   src="https://m.media-amazon.com/images/M/MV5BNTE3OTIxZDYtNjA0NC00N2YxLTg1NGQtOTYxNmZkMDkwOWNjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" alt="" /></h3>
        </div>

      </div>
      
    </Slider>
  );
}