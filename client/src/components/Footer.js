import "../stylesheets/footer.css";

function Footer() {
    return (
        <footer>
            <div className="cuttedBackground"></div>
            <div className="footer-content">
                <h3 id="footer-title">
                    <b>worköholics_rooms</b>
                </h3>
                <div id="middle-content-footer">
                    <div id="footer-description" className="middle-item">
                        <p>
                            We create digital experiences that thrill and
                            connect with the people. What we do passionate us.
                            We´re worköholics.
                        </p>
                    </div>
                    <div id="footer-contact" className="middle-item">
                        <p href="mailto:hello@worköholics.es">
                            hello@worköholics.es
                        </p>{" "}
                        <p href="tel:+34 944 059 957">+34 944 059 957</p>
                    </div>
                    <div id="social-network" className="middle-item">
                        <p>Instagram✓</p>
                        <p>LinkedIn✓</p>
                        <p>Twitter✓</p>
                    </div>
                </div>
                <div id="down-content-footer">
                    <p>Made in Bilbao by Uri, Eneko y Herrera</p>
                    <svg
                        id="little-heart"
                        fill="none"
                        viewBox="0 0 22 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M19.8 2.5V0h-7.578v2.5H9.778V0H2.2v2.5H0V10h2.2v2.75h2.444V15H7.09v2.75h2.444V20h2.934v-2.25h2.444V15h2.444v-2.25H19.8V10H22V2.5h-2.2zm-14.422.25L2.2 2.5 2.444 8V2.75h2.934z"
                            fill="#FB088C"
                        ></path>
                    </svg>
                </div>
            </div>
            <svg
                id="big-heart"
                fill="none"
                viewBox="0 0 22 20"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M19.8 2.5V0h-7.578v2.5H9.778V0H2.2v2.5H0V10h2.2v2.75h2.444V15H7.09v2.75h2.444V20h2.934v-2.25h2.444V15h2.444v-2.25H19.8V10H22V2.5h-2.2zm-14.422.25L2.2 2.5 2.444 8V2.75h2.934z"
                    fill="#FB088C"
                ></path>
            </svg>
        </footer>
    );
}

export default Footer;
