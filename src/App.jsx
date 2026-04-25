import './App.css'
import Button from './components/Buttons/Buttons.jsx'
import Product from './components/Product/Product.jsx'
import bag1 from './assets/bag_1.png';
import bag2 from './assets/bag_2.png';
import bag3 from './assets/bag_3.png';
import bag4 from './assets/bag_4.png';
import brand from './assets/brand.png';
import story from './assets/our_story.png';

function App() {
    return (
        <div className="App">
            <h1>Handbags & Purses</h1>
            <nav>
                <Button
                    buttonText="to the collection"
                    active={true}
                />
                <Button
                    buttonText="shop all bags"
                    active={true}
                />
                <Button
                    buttonText="pre-order"
                    active={false}
                />
            </nav>

            <main>
                <Product
                    extraInfo={"Best seller"}
                    img = {bag1}
                    productName = "The handy bag"
                    price = "€400,-"
                />
                <Product
                    extraInfo={"Best seller"}
                    img = {bag2}
                    productName = "The stylish bag"
                    price = "€250,-"
                />
                <Product
                    extraInfo={"New collection"}
                    img = {bag3}
                    productName = "The simple bag"
                    price = "€300,-"
                />
                <Product
                    extraInfo={"New collection"}
                    img = {bag4}
                    productName = "The trendy bag"
                    price = "€150,-"
                />
            </main>
            <footer>
                <section className="footerText">
                    <h2>The brand</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda cum dignissimos ducimus eligendi exercitationem incidunt nostrum sapiente sunt. Asperiores assumenda atque corporis magnam magni modi nulla perferendis quo quos vel.</p>
                </section>
                <section className="footerImg">
                    <img src={brand} alt="Doos met brandlogo"/>
                </section>
                <section className="footerImg">
                    <img src={story} alt="Twee vrouwen die elkaar lachend omhelzen"/>
                </section>
                <section className="footerText">
                    <h2>Our story</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda cum dignissimos ducimus eligendi exercitationem incidunt nostrum sapiente sunt. Asperiores assumenda atque corporis magnam magni modi nulla perferendis quo quos vel.</p>
                </section>
            </footer>
        </div>
    )
}

export default App
