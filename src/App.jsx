import './App.css'
import Button from './components/Buttons/Buttons.jsx'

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


        </div>
    )
}

export default App
