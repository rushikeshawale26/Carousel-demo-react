import { useState } from "react"

import { Products } from "./shopping-products";

export function ShoppingIndex(){

    const [products] = useState([]);
    const [count, setCount] = useState(0);


    function getProductDetails(product){
        alert(`${product.title} Added to Cart`)
        products.push(product);
        setCount(products.length);
    }


    return(
       <div className="container-fluid">
        <header className="p-2 d-flex bg-light justify-content-between">
            <div className="fs-4 fw-bold bi bi-bag"> Shopping </div>
                <div>
                    <div className="input-group">
                      <input type="text" className="form-control" placeholder="shopping shopping.com" />
                       <button className="bi bi-search btn btn-warning"></button>
                   </div>
               </div>
               <button data-bs-toggle="offcanvas" data-bs-target="#cart" className="bi bi-cart4 btn btn-warning position-relative" ><span className="badge bg-danger rounded rounded-circle position-absolute"></span>{count}</button>
               <div className="offcanvas offcanvas-end" id="cart">
                    <div className="offcanva-header d-flex justify-content-between p-3">
                        <h3>Your Cart Items</h3>
                        <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>
                    </div>
                    <div className="offcanvas-body">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Priview</th>
                                </tr>   
                            </thead>
                            <tbody>
                                {
                                    products.map(product => 
                                        <tr key={product.id}>
                                            <td>{product.title}</td>
                                            <td><img src={product.thumbnail} width={50} height={50} alt="" /></td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>

                    </div>
               </div>
        </header>
        <section>
            <Products onAddClick={getProductDetails}></Products>
        </section>
       </div>
    )
}