import './Buttons.css';

    function Button({ buttonText, active }) {
        return (
            <button
                type="button"
                onClick={() => console.log(buttonText)}
                disabled ={!active}>
                {buttonText}
            </button>
        )
    }

export default Button