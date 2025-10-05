import React from "react"
import {useState} from "react"

// import images from "./data/images";
// import CustomSlider from "./components/ImageSlider/custom.slider";
// import { Slide } from 'react-slideshow-image';
// import 'react-slideshow-image/dist/styles.css';
import "./Home.css"
// Icons Import libraries Section
import { IoIosArrowDown } from "react-icons/io";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FaUniversity } from "react-icons/fa"; 
import { FaGraduationCap } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

// Image import section
// Banner Images
import Logo from '../../Images/SCAFA-Long-Logo-png copy.png';
import image1 from '../../Images/scafa-banner-1.jpg';
import AboutImage from '../../Images/AboutUsImage1.jpeg';
// import image2 from '../../Images/scafa-banner-2.jpg';
// import image3 from '../../Images/scafa-banner-3.jpg';
// import image4 from '../../Images/scafa-banner-4.jpeg';
// Professional Programs Images import section
import acceleratorImage from '../../Images/pro-accelerator.png';
import kitchenImage from '../../Images/pro-kitchen.png';
import pastryImage from '../../Images/pro-pastry.png';
import weekendImage from '../../Images/pro-weekend.png';
//Our Partners Logos Import
import logo1 from '../../Images/culinary.jpg';
import logo2 from '../../Images/dmcc.jpeg';
import logo3 from '../../Images/IACP_logo-2.jpeg';
import logo4 from '../../Images/LOGO1-1.jpg';
//Graduates Placemnent Images import section
import emaar from '../../Images/Emaar.jpg';
import lafaye from '../../Images/Lafaye_ae.jpg';
import emirates from '../../Images/Emirates.jpg';
import ihg from '../../Images/IHG.jpg';
import cipriani from '../../Images/Cipriani.jpg';
import sofitel from '../../Images/Sofitel.jpg';
import anantara from '../../Images/Anantara.jpg';
import hotaru from '../../Images/Hotaru.jpg';
import holiday from '../../Images/Holiday.jpg';
import jw from '../../Images/JW.jpg';
import crown from '../../Images/Crown.jpg';
import royal from '../../Images/Royal.jpg';
// Podcast Image
import chefdream from '../../Images/Chef_Dream.jpg';
//What's app image
// import whatsapp from '../../Images/whatsapp.jpeg';
//Footer Icons
import { FaMapPin } from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { PiWhatsappLogoLight } from "react-icons/pi";
import { TbMailFilled } from "react-icons/tb";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
function Home() {

    const [isAboutUsHovered, setisAboutUsHovered] = useState(false);
    const [isServicesHovered, setisServicesHovered] = useState(false);
    const [isScafaLatestHovered, setisScafaLatestHovered] = useState(false);


    // const slideImages = [
    //     { url: 'scafa-banner-2.jpg', caption: 'Slide 1' },
    //     { url: 'scafa-banner-3.jpg', caption: 'Slide 2' },
    //     { url: 'scafa-banner-4.jpeg', caption: 'Slide 3' },
    //   ];
       
    // const [currentImage, setCurrentImage] = useState(0);
    return (
        <div className="home">

            {/* Text-Scroll Section*/}

            <div className="scroll-container">
                <div className="scroll-text">Time to enroll your kids in a summer cooking camp 2025</div>
            </div>

            {/* Navbar Section*/}

            <div className="navbar">
                <div className="navbar-logo">
                    <img
                        src={Logo}
                        alt="Scafa Logo"
                        className="logo-image" />
                </div>
                <ul className="navbar-list">
                    <li><a href="#Home">HOME</a></li>
                    <li
                        className="about-list"
                        onMouseEnter={() => setisAboutUsHovered(true)}
                        onMouseLeave={() => setisAboutUsHovered(false)}
                    >
                        <a href="#About">ABOUT US<IoIosArrowDown/></a>
                        {isAboutUsHovered && (
                            <div className="about-dropdown">
                                <div className="dropdown-column">
                                    <li><a href="/ABOUT SCAFA">ABOUT SCAFA</a></li>
                                    <li><a href="#SCAFA PHILOSOPHY">SCAFA PHILOSOPHY</a></li>
                                </div>
                            </div>
                        )}
                    </li>
                    <li
                        className="service-list"
                        onMouseEnter={() => setisServicesHovered(true)}
                        onMouseLeave={() => setisServicesHovered(false)}
                    >
                        <a href="#Services">PROGRAM & SERVICES<IoIosArrowDown/></a>
                        {isServicesHovered && (
                            <div className="service-dropdown">
                                <div className="dropdown-column">
                                    <li><a href="/PROFESSIONAL PROGRAMS">PROFESSIONAL PROGRAMS</a></li>
                                    <li><a href="/MENU DEVELOPMENT & CONSULTATION">MENU DVELOPMENT & CONSULTATION</a></li>
                                    <li><a href="/TEAM BUILDING ACTIVITY">TEAM BUILDING ACTIVITY</a></li>
                                </div>
                            </div>
                        )}
                    </li>
                    <li
                        className="ScafaLatest-list"
                        onMouseEnter={() => setisScafaLatestHovered(true)}
                        onMouseLeave={() => setisScafaLatestHovered(false)}
                    >
                        <a href="#Scafa Latest">SCAFA LATEST<IoIosArrowDown /></a>
                        {isScafaLatestHovered && (
                            <div className="scafaLatest-dropdown">
                                <div className="dropdown-column">
                                    <li><a href="/CHEF'S DREAM">CHEF'S DREAM</a></li>
                                    <li><a href="/FOOD VOGUE">FOOD VOGUE</a></li>
                                </div>
                            </div>
                        )}
                    </li>
                    <li><a href="#COntact Us">CONTACT US</a></li>
                </ul>
            </div>

            {/* Images of Scafa */}
            {/* <CustomSlider>
        {images.map((image, index) => {
          return <img key={index} src={image.imgURL} alt={image.imgAlt} />;
        })}
      </CustomSlider> */}
            <div className="images">
                <img
                    src={image1}
                    alt="Scafa_Banner_1"
                    className="banner-image1" />
                {/* <img
                src={image2}
                alt="Scafa_Banner_2"
                className="banner-image2"
            />
            <img
                src={image3}
                alt="Scafa_Banner_3"
                className="banner-image3"
            />
            <img
                src={image4}
                alt="Scafa_Banner_4"
                className="banner-image4"
            /> */}

            </div>

            {/* About Scafa Section */}

            <h1 className="about-us-heading">About Scafa</h1>
            {/* Star Line */}
            <div className="star-line">
                <div className="line-left">
                     <hr/>
                </div>
                <div className="star-line-icon">
                    <FaStar />
                </div>    
                <div className="line-right">
                     <hr/>
                </div>
            </div>
            <div className="about-us-container">
                <div className="about-us-text">
                    <p>Welcome to SCAFA’s website! We are a premier institute dedicated to providing the highest quality culinary education and training to aspiring chefs and culinary professionals. Our mission is to equip our students with the skills and knowledge necessary to succeed in the fast-paced and dynamic world of the culinary arts. At SCAFA, we believe that cooking is both an art and a science, and we strive to provide a comprehensive education that covers all aspects of the culinary industry.</p>
                    <p>Join SCAFA now and start your culinary journey with the best!</p>
                    <button> Read More</button>
                </div>
                <div className="about-us-image">
                    <img
                        src={AboutImage}
                        alt="About_Us"
                        className="about-image" 
                    />
                </div>
            </div>

            {/* About Scafa Icons */}

            <div className="about-icons">
                <div className="campus-icon">
                    <div className="icon-font">
                        <FontAwesomeIcon icon={FaUniversity } />
                        <FaUniversity/>
                        <p>03</p>
                    </div>
                    <p className="campus-icon-text">CAMPUSES</p>
                </div>
                <div className="graduate-icon">
                    <div className="icon-font">
                        <FaGraduationCap />
                        <p className="grad-p">2000+</p>
                    </div>
                    <p className="graduate-icon-text">GRADUATES</p>
                </div>
                <div className="student-icon"> 
                    <div className="icon-font">
                        <FontAwesomeIcon icon={FaUser} />
                        <FaUser />
                        <p>08</p>
                    </div>
                    <p className="student-icon-text">IN-HOUSE INSTRUCTORS</p>
                </div>
                <div className="star-icon">
                    <div className="icon-font">
                        <FontAwesomeIcon icon={FaStar} />
                        <FaStar />
                        <p>01</p>
                    </div>
                    <p className="star-icon-text">ACCREDITING BODIES</p>
                </div>
            </div>

            {/* Professional Programs Section */}

            <div className="professional-programs-background">
                    <h1>Professional Programs</h1>
                            {/* Star Line */}
                    <div className="star-line">
                        <div className="line-left">
                            <hr/>
                        </div>
                        <div className="star-line-icon">
                            <FaStar />
                        </div>    
                        <div className="line-right">
                            <hr/>
                        </div>
                    </div>   
                <div className="program-images">
                    <div className="program-image-s1">
                        <div className="accelerator-image">
                        <img src={acceleratorImage} alt="pro-accelerator" className="pro-accelerator-image" />
                        <div className="image-text-1"><h1>PRO ACCELERATOR</h1></div>
                    </div>
                    <div className="pro-kitchen-image">
                        <img src={kitchenImage} alt="kitchenImage" className="kitchenImage" />
                        <div className="image-text-2"><h1>PRO KITCHEN</h1></div>
                    </div>
                    </div>
                    <div className="program-image-s2">
                    <div className="pro-pastry-image">
                        <img src={pastryImage} alt="pastryImage" className="pastryImage" />
                        <div className="image-text-3"><h1>PRO PASTRY</h1></div>
                    </div>
                    <div className="pro-weekend-image">
                        <img src={weekendImage} alt="weekendImage" className="weekendImage" />  
                        <div className="image-text-4"><h1>PRO WEEKEND</h1></div>
                    </div>
                    </div>
                </div>      
            </div>

            {/* Our Partners Section */}

            <h1 class="our-partners-heading">OUR PARTNERS</h1>
            {/* Star Line */}
            <div className="star-line">
                        <div className="line-left">
                            <hr/>
                        </div>
                        <div className="star-line-icon">
                            <FaStar />
                        </div>    
                        <div className="line-right">
                            <hr/>
                        </div>
            </div>   
            <div className="logo-container">
                {/*Here i put div in same line for diplaying then in block*/}
                <div className="our-partners-logo1">
                    <img src={logo1} alt="logo1" className="logo1" />
                </div>
                <div className="our-partners-logo2">
                    <img src={logo2} alt="logo2" className="logo2" />
                </div>    
                <div className="our-partners-text">
                    <p>KHDA APPROVED Training Institute</p>
                </div>
                <div className="our-partners-logo3">
                    <img src={logo3} alt="logo3" className="logo3" />
                </div> 
                <div className="our-partners-logo4">
                    <img src={logo4} alt="logo4" className="logo4" />
                </div>
          
            </div>    

            {/* Graduates Placement partnerships Section */}

            <h1 class="graduates-partnership-heading">Graduate Placement Partnerships</h1>
                  {/* Star Line */}
                  <div className="star-line">
                        <div className="line-left">
                            <hr/>
                        </div>
                        <div className="star-line-icon">
                            <FaStar />
                        </div>    
                        <div className="line-right">
                            <hr/>
                        </div>
                 </div> 
            {/* First Row */}
            <div className="placement-logo-row1">
            <div className="placement-logo1">
                    <img src={emaar} alt="logo1" className="emaar-img" />
                </div>
                <div className="placement-logo2">
                    <img src={lafaye} alt="logo2" className="lafaye-img" />
                </div>
                <div className="placement-logo3">
                    < img src={emirates} alt="logo3" className="emirates-img" />
                 </div>
                <div className="placement-logo4">
                    <img src={ihg} alt="logo4" className="ihg-img" />
                </div>
            </div>
            {/* Second Row */}
            <div className="placement-logo-row2">
                <div className="placement-logo5">
                    <img src={cipriani} alt="logo5" className="cipriani-img" />
                </div>
                <div className="placement-logo6">
                    <img src={sofitel} alt="logo6" className="sofitel-img" />
                </div>
                <div className="placement-logo7">
                    < img src={anantara} alt="logo7" className="anantara-img" />
                </div>
                <div className="placement-logo8">
                    <img src={hotaru} alt="logo8" className="hotaru-img" />
                </div>
            </div>
            {/* Third Row */}
            <div className="placement-logo-row2">
                <div className="placement-logo9">
                    <img src={holiday} alt="logo9" className="holiday-img" />
                </div>
                <div className="placement-logo10">
                    <img src={jw} alt="logo10" className="jw-img" />
                </div>
                <div className="placement-logo11">
                    < img src={crown} alt="logo11" className="crown-img" />
                </div>
                <div className="placement-logo12">
                    <img src={royal} alt="logo12" className="royal-img" />
                </div>
            </div>

            {/* Our Podcast Section */}
        <div className="our-podcast-background">
            <h1 class="our-podcast-heading">OUR PODCAST</h1>
                 {/* Star Line */}
                 <div className="star-line">
                        <div className="line-left">
                            <hr/>
                        </div>
                        <div className="star-line-icon">
                            <FaStar />
                        </div>    
                        <div className="line-right">
                            <hr/>
                        </div>
                 </div> 
            <div className="podcast-container">
                <div className="podcast-left">
                    <img src={chefdream} alt="chefdream" className="podcastImage" />
                    <p>Vist our 13 episode podcast for a great insight info life as student of SCAFA. Learn more about our  course and meet some  of our alumni and partners.</p>
                    <button className="podcast-button">Visit Now</button>
                </div>
                <div className="podcast-right">
                    <iframe width="550" height="309" 
                    src="https://www.youtube.com/embed/k9Faty0Fw80" 
                    title="Food Revolution ft. Alisha Haque-Burns | @SCAFAltd" 
                    frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerpolicy="strict-origin-when-cross-origin" 
                    allowfullscreen>
                    </iframe>
                </div>
            </div>
        </div>

            {/* Our Whatsapp Section */}
                
            <div className="bg">
                <h1 className="whatsapp-h1">WHATSAPP NOW! +971 521100232</h1>
                <button className="whatsapp-button">Contact Us</button>
            </div>
            

            {/* Footer Section */}

            <div className="footer">
                    <div className="footer-s1">
                        <div className="footer-logo1">
                                <div className="footer-icon1">
                                      <FaMapPin />
                                </div>    
                            <div className="footer-text1">
                                <div className="Location-text">
                                    <div className="Location-text1">
                                        <p>Under Platinum Tower- Unit I6,</p>
                                        <p>Promenade Level, Cluster I - Jumeirah Lake</p>
                                        <p>Towers - Dubai</p>
                                    </div>
                                    <p className="numb">Open from 9am to 6pm</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="footer-logo1">
                            <div className="footer-icon2">
                                   <MdPhoneIphone />
                            </div>
                            <div className="footer-text1">
                            <div className="Location-text1">
                                <p>Give us a call</p>
                            </div>      
                            <p className="numb">+9714 3794044</p>
                            </div>
                        </div>
                        <div className="footer-logo1">
                            <div className="footer-icon3">
                                <PiWhatsappLogoLight />
                            </div>
                            <div className="footer-text1">
                            <div className="Location-text1">
                                <p>Chat Us</p>
                            </div>
                                <p className="numb">+971 521100232</p>
                            </div>
                        </div>
                        <div className="footer-logo1">
                            <div className="footer-icon4">
                                <TbMailFilled />    
                            </div>
                            <div className="footer-text1">
                            <div className="Location-text1">
                                <p>Send us an email</p>
                            </div>
                                <p className="numb">info@scafa.ae</p>
                            </div>
                        </div>
                    </div>

                {/* Footer Row 2 */}

                    <div className="footer-s2">

                        <div className="footer-main-logo">
                            <img src={Logo} alt="logo5" className="scafa-footer-img" />
                            <p className="scafa-img-text">Dubai’s Ultimate Culinary School</p>
                        </div>
                        <ul className="footer-list">
                            <h2>Amateur Programs</h2>
                            <p><IoIosArrowForward /> Fundamentals Of Cuisine</p>
                            <p><IoIosArrowForward /> Fundamentals Of pastry</p>
                            <p><IoIosArrowForward /> Mini Masterchef Program</p>
                        </ul>
                        <ul className="footer-list">
                             <h2>Professional Programs</h2>
                             <p><IoIosArrowForward /> Pro accelerator</p>
                             <p><IoIosArrowForward /> Pro Kitchen</p>
                             <p><IoIosArrowForward /> Pro Pastry</p>
                             <p><IoIosArrowForward /> Pro Weekend</p>
                             <p><IoIosArrowForward /> Pro Weekend Pastry</p>
                        </ul>
                        <ul className="footer-list">
                            <h2>Follow Us</h2>
                            <div className="footer-icons-last">
                              <FaFacebook />
                             <FaInstagram />
                             <IoLogoYoutube />
                             <FaLinkedin />
                            </div>
                        </ul>
                    </div>   
                    <div className="footer-s3">
                        <p className="copyright">Copyright 2024 |  Scafa. Powered By <h4>Muasa Solutions.</h4></p>
                        <div className="last-para">
                        <p>Privacy Policy</p>
                        <p>Terms & Conditions</p>
                        </div>
                    </div>
 
            </div>

                
                    {/* <Slide>
                        {slideImages.map((slideImage, index) => (
                            <div key={index} style={{ backgroundImage: `url(${slideImage.url})`, height: '400px', backgroundSize: 'cover' }}>
                            <span>{slideImage.caption}</span>
                            </div>
                        ))}
                  </Slide> */}
                

            
        </div>
    );
}

export default Home;
