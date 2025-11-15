import React,{useEffect} from 'react'
import { useParams } from 'react-router';
import { getUserDetails,getProducts } from '../api';


function UserProfile() {
    const { id } = useParams();
   
      async function fetchUserDetails() {
        try {
        const userDetails = await getUserDetails(id);
        if(userDetails.role === 'User'){
          return userDetails;
        }else{
          window.location.href = '/';
        }

        } catch (error) {
            console.error("Error fetching user details:", error);
        }
      } 
 fetchUserDetails();


  const [user, setUser] = React.useState(null);
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    // reuse the fetchUserDetails function defined above
    fetchUserDetails()
      .then((details) => {
        if (!mounted) return;
        if (details) {
          setUser(details);
          return getProducts();
        } else {
          setError('No user data returned');
          return [];
        }
      })
      .then((productsData) => {
        if (!mounted) return;
        setProducts(Array.isArray(productsData) ? productsData : []);
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setError(err.message || 'Error fetching data');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  const handleAddtoCart = (productId) => {
    // Simple cart implementation using localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ productId, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Product added to cart!');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-3 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-6 rounded shadow text-red-600">{error}</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4 p-6">
      <div className="bg-white p-6 rounded shadow text-gray-700">User not found</div>

      <button
        onClick={() => (window.location.href = '/cart')}
        className="inline-flex items-center gap-3 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        aria-label="View cart"
      >
        <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 6m13-6l2 6m-6-6v6" />
        </svg>

        <span className="font-medium">View Cart</span>

        <span className="ml-2 inline-flex items-center justify-center bg-white text-blue-700 text-sm font-semibold px-2 py-0.5 rounded-full">
        {products?.length ?? 0}
        </span>
      </button>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-lg shadow p-6 flex items-center gap-6">
            <img
              src={user.avatar || 'https://cdn-icons-png.flaticon.com/128/456/456212.png'}
              alt={user.name || 'User avatar'}
              className="h-24 w-24 rounded-full object-cover border"
            />
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">{user.name || 'Unnamed User'}</h1>
              <p className="text-sm text-gray-500">{user.email || 'No email provided'}</p>
              <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {user.role || 'User'}
              </span>
            </div>
          </div>

          <section className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Products</h2>
              <p className="text-sm text-gray-500">{products.length} item(s)</p>
            </div>

            {products.length === 0 ? (
              <div className="bg-white p-6 rounded shadow text-center text-gray-600">
                No products found for this user.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                  <div key={p.id || p._id || Math.random()} className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="h-44 bg-gray-100 flex items-center justify-center">
                      <img
                        src={p.image || 'https://img.freepik.com/free-photo/green-product-background_53876-90135.jpg'}
                        alt={p.name || 'Product image'}
                        className="max-h-44 object-contain"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-800">{p.name || 'Untitled product'}</h3>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{p.description || 'No description'}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-900">${p.price ?? '0.00'}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAddtoCart(p.id || p._id )}
                            className="inline-block bg-green-600 text-white px-3 py-1 text-sm rounded hover:bg-green-700"
                          >
                            Add to Cart
                          </button>
                          {/* <a
                            href={p.url || '#'}
                            className="inline-block bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700"
                          >
                            View
                          </a> */}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

export default UserProfile