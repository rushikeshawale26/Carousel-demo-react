import axios from "axios";
import { useEffect, useRef, useState } from "react"

export function CarouselDemo(){

    const [product, setProduct] = useState({id:0, title:null, price:0, description:null, rating:null, image:null});
    const [status, setStatus] = useState('');
    
    let productID = useRef(1);
    let thread = useRef(null);

    function LoadProducts(id){
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(Response=>{
            setProduct(Response.data);
        })
        .catch(()=>{
            console.log(error);R
        })
    }
    

    
    
    function handleNextClick(){
        productID.current = productID.current + 1;
        LoadProducts(productID.current);
        setStatus("Slide Show - Manual")
        
    }
    
    function handlePriviousClick(){
        productID.current = productID.current - 1;
        LoadProducts(productID.current);
        setStatus("Slide Show - Manual")
    }
    
    function LoadProductAuto(){
        productID.current = productID.current + 1;
        LoadProducts(productID.current);
    }
    
    function handlePlayClick(){
        thread.current =  setInterval(LoadProductAuto, 5000);
        setStatus("Slide Show - Started");
    }
    
    function handlePauseClick(){
        clearTimeout(thread.current);
        setStatus("Slide Show - Pause");
    }

    function handleSeekbarChange(e){
        productID.current = e.target.value;
        LoadProducts(productID.current);
    }

    useEffect(()=>{
        LoadProducts(1);
    },[])


    return(
        <div className="conatiner-fluid d-flex justify-content-center">
            <div className="card p-2 m-2 w-50">
                <div className="card-header text-center fw-bold">
                    {product.title}
                <div className="fw-bold">
                    <p>{status}</p>
                </div>
                </div>
                <div className="card-body">
                        <div className="row">
                            <div className="col-1 d-flex flex-column justify-content-center align-items-center">
                              <button onClick={handlePriviousClick} className="bi btn btn-dark bi-chevron-left"></button>
                            </div>
                            <div className="col-10">
                                 <img src={product.image} width="100%" height="300" />
                            </div>
                            <div className="col-1 d-flex flex-column justify-content-center align-items-center">
                               <button onClick={handleNextClick} className="bi btn btn-dark bi-chevron-right"></button>
                            </div>
                        </div>
                        <div className="d-flex justify-content-center p-2">
                            <input value={productID.current} onChange={handleSeekbarChange} type="range" min="1" max="20" className="w-50 form-range" />
                        </div>
                </div>
                <div className="card-footer text-center">
                    <button className="btn btn-warning bi bi-play" onClick={handlePlayClick}></button>
                    <button className="btn btn-danger bi bi-pause mx-2" onClick={handlePauseClick}></button>
                </div>

            </div>
        </div>
    )
}