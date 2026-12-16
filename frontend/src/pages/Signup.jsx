import toast from 'react-hot-toast';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';      
 
const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
    
      if (response.ok) {
        const userId = data._id || data.user?._id || data.newUser?._id || data.data?._id;

        if (!userId) {
          console.error("Missing user ID in signup response:", data);
          toast.error("Signup succeeded, but user ID was not returned.");
          return;
        }

        localStorage.setItem("userId", userId);
        toast.success('Signup Successful! ✅');
        setTimeout(() => {
          navigate('/chat');
        }, 1500);

      } else {
        toast.error(data.message + '❌' || data.Error + '❌' || 'Kuch galat hua! ❌');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Server connect nahi ho pa raha! ❌');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow-sm w-100" style={{ maxWidth: '420px' }}>
        <form onSubmit={handleSubmit}>
          <h2 className="h4 mb-4 text-center">Create Account</h2>

          <div className="mb-3">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              type="text"
              id="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              placeholder="create username"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              placeholder="student@example.com"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              placeholder="create password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Sign Up</button>
        </form>
          <p className="text-center text-muted mt-3 mb-0">
            Already have an account?{' '}
            <Link to="/login" className="text-decoration-none fw-semibold">
              Log in
            </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;