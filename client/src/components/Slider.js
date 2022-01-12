import { Carousel } from 'react-responsive-carousel';
import calle from "../images/slider/calle.png"
import responsive from "../images/slider/responsive.jpg"
import rooms from "../images/slider/rooms.png"
import "../stylesheets/slider.css"
import "react-responsive-carousel/lib/styles/carousel.min.css";


function Slider() {
    return (
        <>
<div className='sliderContent'>
      <Carousel
        showStatus={false}
        showArrows={true}
        autoPlay={true}
        infiniteLoop={true}
        showIndicators={false}
        transitionTime={500}
        showThumbs={false}
        width="50vw">
      
        <div className="slide-holder">
          <div className="text-container">
            <div className="slider-text">
              <h2>Choose the perfect room for your meeting</h2>
            
            </div>
            <img className='slideImg' alt={rooms} src={rooms} />
          </div>
        </div>
        <div className="slide-holder">
          <div className="text-container">
            <div className="slider-text">
              <h2>Book meeting rooms anywhere</h2>
           
            </div>
            <img className='slideImg' alt={responsive} src={responsive} />
          </div>
        </div>
        <div className="slide-holder">
          <div className="text-container">
            <div className="slider-text">
              <h2>Bilbao worköholics offices</h2>
        
            </div>
            <img className='slideImg' alt={calle} src={calle}/>
          </div>
        </div>
      </Carousel>
    </div>

        </>
    )
  }

  export default Slider;