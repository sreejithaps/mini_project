import React from 'react'
import { useParams } from 'react-router';
import { getUserDetails,addProduct } from '../api';

function Admin() {
    const { id } = useParams();
    async function fetchAdminDetails() {
        try {
        const adminDetails = await getUserDetails(id);
        if(adminDetails.role === 'Admin'){
          return adminDetails;
        }else{
          window.location.href = '/';
        } 
        } catch (error) {
            console.error("Error fetching admin details:", error);
        }
      } 
 fetchAdminDetails();

const [productName, setProductName] = React.useState('');
const [price, setPrice] = React.useState('');
const [stock, setStock] = React.useState('');

const handleAddProduct = async (e) => {
    e.preventDefault();
    // Here you would typically send the product data to the backend API
    const productData = {
      name: productName,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
    };
    try {
      const res = await addProduct(productData);
      console.log('Product added successfully:', res);
      alert('Product added successfully!');
      // Clear the form
      setProductName('');
      setPrice('');
      setStock('');
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product. Please try again.');
    }
  }
  

  return (
    <>
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Product</h1>
        
        <form  className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Available Stock
            </label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            onClick ={handleAddProduct}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
    </>
  )
}

export default Admin