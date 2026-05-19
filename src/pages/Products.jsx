import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct, deleteProduct, getProducts } from '../features/products/productSlice';
import { useNavigate } from 'react-router-dom';

const Products = () => {
    const navigate = useNavigate();

    if (!localStorage.getItem("token")) {
        navigate("/");
    }

    const dispatch = useDispatch();

    const { items, loading } = useSelector(
        (state) => state.products
    );

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);

    const handleAdd = () => {
        if (!title || !price) {
            alert("fill all fields");
            return;
        }

        const newProduct = {
            id: Date.now(),
            title,
            price: Number(price),
        };

        dispatch(addProduct(newProduct));

        setTitle("");
        setPrice("");
    };

    const handleDelete = (id) => {
        dispatch(deleteProduct(id));
    };

    if (loading && items.length === 0) {
        return <h1 className='text-center mt-5'>Loading...</h1>;
    }

    return (
        <div className='container mt-5'>
            <div className='d-flex justify-content-between mb-4'>
                <h2>Products</h2>
            </div>

            <button
                className='btn btn-danger mb-3'
                onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/");
                }}
            >
                Logout
            </button>

            <div className='card p-3 mb-4'>
                <h4>Add Product</h4>

                <input
                    type="text"
                    className='form-control mb-3'
                    placeholder='Product Title'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="number"
                    className='form-control mb-3'
                    placeholder='Price'
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <button
                    className='btn btn-success'
                    onClick={handleAdd}
                >
                    Add Product
                </button>
            </div>

            <table className='table table-bordered'>
                <thead className='table-dark'>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {items.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center">
                                No products found
                            </td>
                        </tr>
                    ) : (
                        items.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.title}</td>
                                <td>{product.price}</td>
                                <td>
                                    <button
                                        className='btn btn-danger btn-sm'
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Products