import './Product.css';

function Product({extraInfo, img, productName, price}) {
    return (
        <article>
            <span>{extraInfo}</span>
            <img src={img} alt="{productName}"/>
            <p>{productName}</p>
            <h4>{price}</h4>
        </article>
    )
}

export default Product