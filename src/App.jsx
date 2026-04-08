import React from 'react'
import './index.css'
import logo from "./assets/logo.png"
import Feature from "./assets/Feature PJ.png"
import icon31 from "./assets/icon (31).png"
import icon32 from "./assets/icon (32).png"
import man from "./assets/man.png"
import icon33 from "./assets/icon (33).png"
import icon34 from "./assets/icon (34).png"
import icon35 from "./assets/icon (35).png"
import icon36 from "./assets/icon (36).png"
import icon37 from "./assets/icon (37).png"
import icon38 from "./assets/icon (38).png"
import num from "./assets/num.png"
import unsplash from "./assets/unsplash.png"
import unsplash1 from "./assets/unsplash1.png"
import unsplash2 from "./assets/unsplash2.png"
import unsplash3 from "./assets/unsplash3.png"

const App = () => {
    return (
        <>
            <nav className='navbar'>
                <div>
                    <img src={logo} alt="" />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "50px" }}>
                    <p>Home</p>
                    <p>About Us</p>
                    <p>Projects</p>
                    <p>Services</p>
                    <p style={{ color: "#F9995D" }}>Contact Us</p>
                </div>
            </nav>

            <main>
                <section className='contaner'>
                    <div className='div1'>
                        <div>
                            <h1 className='Building'>Building things is our mission.</h1>
                        </div>
                        <div>
                            <img className='img1' src={Feature} alt="" />
                        </div>
                    </div>
                </section>

                <section className='section2'>
                    <h1 style={{ textAlign: "center" }}>Our Reputation</h1>
                    <div className='divgrid'>
                        <div className='div2'>
                            <div>
                                <img src={icon31} alt="" />
                            </div>
                            <h3>Best Services</h3>
                            <p>Nullam senectus porttitor in eget. Eget rutrum leo interdum.</p>
                        </div>
                        <div className='div2'>
                            <div>
                                <img src={icon31} alt="" />
                            </div>
                            <h3>Best Teams</h3>
                            <p>Cursus semper tellus volutpat aliquet lacus.</p>
                        </div>
                        <div className='div2'>
                            <div>
                                <img src={icon32} alt="" />
                            </div>
                            <h3>Best Designs</h3>
                            <p>Ultricies at ipsum nunc, tristique nam lectus.</p>
                        </div>
                    </div>
                </section>

                <section className='section3'>
                    <div>
                        <img src={man} alt="" />
                    </div>
                    <div className='divbox'>
                        <h1 style={{ fontSize: "36px" }}>About us</h1>
                        <div style={{ width: "388px", marginTop: "40px", fontSize: "20px" }}>
                            <p>For more than 30 years we have been delivering world-class construction and we’ve built many lasting relationships along the way.</p>
                            <p style={{ marginTop: "25px" }}>We’ve matured into an industry leader and trusted resource for those seeking quality, innovation and reliability when building in the U.S.</p>
                        </div>
                        <div style={{ marginTop: "70px" }}>
                            <button className='btn'>More on Our History</button>
                        </div>
                    </div>
                </section>

                <section style={{ backgroundColor: "#F6F8F7" }}>
                    <div className='div3'>
                        <h1 style={{ textAlign: "center" }}>Services</h1>
                        <div className='divgrid2'>
                            <div className='dibbox2'>
                                <img src={icon33} alt="" />
                                <hr style={{ width: "60px", margin: "10px 0px", borderColor: "lightgray" }} />
                                <p style={{ fontSize: "20px", color: "#2947A9" }}>Construction</p>
                            </div>
                            <div className='dibbox2' style={{ background: "#2947A9" }}>
                                <img src={icon34} alt="" />
                                <hr style={{ width: "60px", margin: "10px 0px", borderColor: "white" }} />
                                <p style={{ fontSize: "20px", color: "white" }}>Renovation</p>
                            </div>
                            <div className='dibbox2'>
                                <img src={icon35} alt="" />
                                <hr style={{ width: "60px", margin: "10px 0px", borderColor: "lightgray" }} />
                                <p style={{ fontSize: "20px", color: "#2947A9" }}>Consultation</p>
                            </div>
                            <div className='dibbox2' style={{ background: "#2947A9" }}>
                                <img src={icon36} alt="" />
                                <hr style={{ width: "60px", margin: "10px 0px", borderColor: "white" }} />
                                <p style={{ fontSize: "20px", color: "white" }}>Repair Services</p>
                            </div>
                            <div className='dibbox2'>
                                <img src={icon37} alt="" />
                                <hr style={{ width: "60px", margin: "10px 0px", borderColor: "lightgray" }} />
                                <p style={{ fontSize: "20px", color: "#2947A9" }}>Architecture</p>
                            </div>
                            <div className='dibbox2' style={{ background: "#2947A9" }}>
                                <img src={icon38} alt="" />
                                <hr style={{ width: "60px", margin: "10px 0px", borderColor: "white" }} />
                                <p style={{ fontSize: "20px", color: "white" }}>Electric</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='section4'>
                    <div>
                        <img src={num} alt="" />
                    </div>
                    <div className='div4'>
                        <h1 style={{ fontSize: "60px", fontWeight: "700", color: "#2947A9" }}>30 Years Experience</h1>
                        <p style={{ fontSize: "20px" }}>Our company has been the leading provided construction services to clients throughout the USA since 1988.</p>
                        <div>
                            <button className='btn3'>Contact Us</button>
                        </div>
                    </div>
                </section>

                <section className='section5'>
                    <div className='div5'>
                        <div>
                            <h1>Free consultation with exceptional quality</h1>
                            <p style={{ marginTop: "20px" }}>Just one call away: <span className='span'>+84 1102 2703</span></p>
                        </div>
                        <div>
                            <button className='btn3'>Get your consultation</button>
                        </div>
                    </div>
                </section>

                <section className='section6'>
                    <h1>Projects</h1>
                    <div className='contaner1'>
                        <div className='div6'>
                            <div className='divv'>
                                <hr className='hrborder' />
                                <p style={{ color: "#2947A9" }}>All</p>
                            </div>
                            <p style={{ marginLeft: "15px" }}>Commercial</p>
                            <p style={{ marginLeft: "15px" }}>Residential</p>
                            <p style={{ marginLeft: "15px" }}>Other</p>
                        </div>
                        <div>
                            <div className='div7'>
                                <div>
                                    <img style={{ width: "380px" }} src={unsplash} alt="" />
                                    <div className='divvv'>
                                        <p style={{ fontSize: "20px", fontWeight: "700" }}>Wildstone Infra Hotel</p>
                                        <p>2715 Ash Dr. San Jose, South Dakota</p>
                                    </div>
                                </div>
                                <div>
                                    <img style={{ width: "380px" }} src={unsplash1} alt="" />
                                    <div className='divvv'>
                                        <p style={{ fontSize: "20px", fontWeight: "700" }}>Wish Stone Building</p>
                                        <p>2972 Westheimer Rd. Santa Ana, Illinois </p>
                                    </div>
                                </div>
                                <div>
                                    <img style={{ width: "380px" }} src={unsplash2} alt="" />
                                    <div className='divvv'>
                                        <p style={{ fontSize: "20px", fontWeight: "700" }}>Mr. Parkinston’s House</p>
                                        <p>3517 W. Gray St. Utica, Pennsylvania</p>
                                    </div>
                                </div>
                                <div>
                                    <img style={{ width: "380px" }} src={unsplash3} alt="" />
                                    <div className='divvv'>
                                        <p style={{ fontSize: "20px", fontWeight: "700" }}>Oregano Height</p>
                                        <p>2464 Royal Ln. Mesa, New Jersey </p>
                                    </div>
                                </div>
                            </div>

                            <div className='contaner3'>
                                <div>
                                    <button className='btn4'><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                                    </svg>
                                    </span>Back</button>
                                </div>
                                <div className='divcurcle'></div>
                                <div className='divcurcle1'></div>
                                <div className='divcurcle1'></div>
                                <div className='divcurcle1'></div>
                                <div className='divcurcle1'></div>
                                <div>
                                    <button className='btn4'>Next <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                    </svg>
                                    </span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{background:"#F6F8F7"}}>
                    <div className='div8'>
                        <h1 style={{textAlign:"center"}}>What can us do for you?</h1>
                        <p style={{width:"539px",textAlign:"center",margin:"auto",marginTop:"20px"}}>We are ready to work on a project of any complexity, whether it’s commercial or residential.</p>
                        <div className='divinput'>
                            <div className='divinput1'>
                                <input style={{width:"250px",padding:"10px",outline:"none",borderRadius:"5px",border:"1px solid #E0E3EB"}} type="text" placeholder='Your Name*' />
                                <input style={{width:"250px",padding:"10px",outline:"none",borderRadius:"5px",border:"1px solid #E0E3EB"}} type="text" placeholder='Email*' />
                            </div>
                            <div className='divinput1' style={{marginTop:"20px"}}>
                                <input style={{width:"250px",padding:"10px",outline:"none",borderRadius:"5px",border:"1px solid #E0E3EB"}} type="text" placeholder='Reason for Contacting*' />
                                <input style={{width:"250px",padding:"10px",outline:"none",borderRadius:"5px",border:"1px solid #E0E3EB"}} type="text" placeholder='Phone' />
                            </div>
                            <textarea className='textarea' placeholder='Message' name="" id=""></textarea>
                            <p style={{marginTop:"5px"}}> <span style={{color:"orange"}}>* </span>indicates a required field</p>
                            <div>
                                <button className='btn5'>Submit</button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default App
