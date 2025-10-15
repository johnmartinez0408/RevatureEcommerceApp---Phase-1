import { useEffect, useState } from "react";

const ProductDetailsPage = ()=>{
    
    const [product, setProduct] = useState({});
    const [productImages, setProductImages] = useState([]);
    const productId =24;
    const getData = ()=>{
        fetch(`https://api.escuelajs.co/api/v1/products/${productId}`)
            .then((results)=> results.json())
            .then((data)=> {
                setProduct(data);
                setProductImages(data.images)
            })
            .catch((error)=>console.log(error))
    }
    
    useEffect(()=>{
        getData();
    },[productId])
    


    return (
        <div className="card" style={{width: "100%"}}>
            <div className="card">
                <div className="card-body text-center">
                    <h1 className="card-title">{product.title}</h1>
                    <span class="badge badge-secondary">{product.category?.name}</span>
                    <h4>${product.price}</h4>
                    {
                        productImages.map((imageUrl)=>{
                            return(
                                <img className="img-thumbnail" style={{width:"300px", height:"300px"}} src={imageUrl}/>
                            )
                        })
                    }
                    
                    <p style={{padding:"20px", fontSize:"20px"}}>{product.description}</p>
                    
                </div>
            </div>
        </div>
    )
}

export default ProductDetailsPage;