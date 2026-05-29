import { useState } from 'react';
import axios from 'axios'; // 1. Import Axios

function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 2. Use Axios to send a POST request to your backend server
      // Replace 5000 with whatever port your Node.js server runs on!
      const response = await axios.post('http://localhost:5000/users', formData);
      
      // 3. Handle a successful response from the backend
      console.log('Backend response:', response.data);
      alert('Login successful! Message from server: ' + response.data.msg);
      
    } catch (error) {
      // 4. Handle errors (e.g., bad credentials or network issues)
      console.error('Error connecting to backend:', error);
      alert(error.response?.data?.msg || 'Something went wrong');
    }
  };

  return (
    <div className="flex flex-col justify-center min-h-[80vh] px-4">
      <form onSubmit={handleSubmit} className='w-full max-w-md mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-100'>
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <div className='mb-4'>
          <label className='block text-gray-700 font-semibold mb-2'>Username</label>
          <input type='text' id='username' onChange={handleChange} className='w-full px-4 py-2.5 border rounded-lg' required />
        </div>
        <div className='mb-6'>
          <label className='block text-gray-700 font-semibold mb-2'>Password</label>
          <input type='password' id='password' onChange={handleChange} className='w-full px-4 py-2.5 border rounded-lg' required />
        </div>
        <button type='submit' className='w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 cursor-pointer'>
          Submit to Backend
        </button>
      </form>
    </div>
  );
}

export default Login;