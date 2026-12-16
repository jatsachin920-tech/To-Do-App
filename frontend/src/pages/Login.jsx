import toast from 'react-hot-toast';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log(data);
      

      if (response.ok) {
        const userId = data.user.userId

        if (!userId) {
          console.error("Missing user ID in signup response:", data);
          toast.error("Signin succeeded, but user ID was not returned.");
          return;
        }

        localStorage.setItem("userId", userId);

        toast.success('Login Successful! ✅');
        setTimeout(() => {
          navigate('/chat');
        }, 1500);
      } else {
        toast.error((data.message || data.Error || 'Kuch galat hua!') + ' ❌');
      }
    } catch (err) {
      console.error('Error:', err);
      toast.error('Server connect nahi ho pa raha! ❌');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow-sm w-100" style={{ maxWidth: '420px' }}>
        <form onSubmit={handleSubmit} autoComplete="off">
          <h2 className="h4 mb-4 text-center">Login</h2>

          <div className="mb-3">
            <label htmlFor="username" className="form-label">UserName</label>
            <input
              type="text"
              id="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter Username"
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
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>

        <p className="text-center text-muted mt-3 mb-0">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-decoration-none fw-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;