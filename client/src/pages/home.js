import Nav from "../components/Home-nav";
import Slider from "../components/Slider";
import Content from "../components/Home-content";
import Footer from "../components/Footer";

function Home() {
    return (<>
    <Nav/>
        <main>
                <Slider/>
                <Content/>
        </main>
    <Footer/>

    </>)
}

  export default Home;