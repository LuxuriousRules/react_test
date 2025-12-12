import items from "../../data/items.js"



function Product1dress () {

 const product = items.find(item => item.id === 1);

    return(
        <div className="dress1" data-aos="fade-up">
            <h1 className="dress1__name">{product.name}</h1>
            <img className="dress1__img" src={product.src} alt="dress" style={{width: "180px"}}/>
            <p className="dres1__description">{product.description}</p>
        </div>
    );
}

function Product2dress () {

    const product = items.find(item => item.id === 2);
    
    return(

           <div className="dress1" data-aos="fade-right">
            <h1 className="dress1__name">{product.name}</h1>
            <img className="dress1__img" src={product.src} alt="dress" style={{width: "180px"}}/>
            <p className="dres1__description">{product.description}</p>
        </div>
    
    );
    
}

function Product3dress () {
  
    const product = items.find(item => item.id === 3);
    
    return (
          <div className="dress1" data-aos="fade-left">
            <h1 className="dress1__name">{product.name}</h1>
            <img className="dress1__img" src={product.src} alt="dress" style={{width: "180px"}}/>
            <p className="dres1__description">{product.description}</p>
        </div>

    );
}

export { Product1dress, Product2dress, Product3dress };
