import axios from "axios"
import { useEffect, useState } from "react"

export function Products({onAddClick}){


    const [data, setData] = useState({products:[]})

    function LoadProducts(){
        axios.get(`https://dummyjson.com/products`)
        .then(Response =>{
            setData(Response.data);
        })
        .catch((error) =>{
            console.log(error);
        })
    }

    function onAddclick(product){
        onAddClick(product)
    }

    useEffect(()=>{
        LoadProducts()
    }, []);

    return(
        <div className="d-flex flex-wrap  overflow-auto">
            {
                data.products.map(product =>
                   <div className="card p-2 mt-3" style={{}} key={product.id} style={{width:'25   0px'}}>
                        <img className="card-img-top" src={product.thumbnail}/>

                        <div className="card-header">
                            <h5>{product.title}</h5>
                        </div>
                        <div className="card-body">
                            <h3>{product.price}</h3>
                        </div>
                        <div className="card-footer">
                            <button onClick={()=> onAddClick(product)} className="btn btn-danger w-100">Add to Cart</button>
                        </div>
                   </div>    
                )
            }
        </div>
    )
}