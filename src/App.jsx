import './App.css'
import Button from './components/Buttons/Buttons.jsx'
import Product from './components/Product/Product.jsx'
import bag1 from './assets/bag_1.png';
import bag2 from './assets/bag_2.png';
import bag3 from './assets/bag_3.png';
import bag4 from './assets/bag_4.png';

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



        </div>
    )
}

export default App
