import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="page_section">
            <div className="section_image">
                <img src="/images/food2.png" alt="Food image" />
            </div>
            <div className="section_content">
                <h1>Meat, Eat & Enjoy the <span>True Taste</span></h1>
                <p className="section_description">
                    Experience the finest flavors and highest quality ingredients in every dish we serve.
                </p>
                <Link to="/menu" className="btn">Order Now</Link>
            </div>
        </section>
    );
}

export default Home;
