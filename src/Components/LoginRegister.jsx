import { useState } from 'react';

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!isLogin && formData.password !== formData.confirmPassword) {
//       alert("Passwords don't match");
//       return;
//     }
//     console.log(isLogin ? 'Logging in' : 'Registering', formData);
//   };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isLogin && formData.password !== formData.confirmPassword) {
            alert("Passwords don't match");
            return;
        }

        const url = isLogin ? '/api/login' : '/api/register';

        try {
            const payload = isLogin
            ? { email: formData.email, password: formData.password }
            : {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                };

            const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
            throw new Error(data.message || 'Something went wrong');
            }

            alert(data.message);

            if (isLogin) {
            localStorage.setItem('token', data.token); // store JWT token
            // TODO: navigate to profile/homepage if needed
            }

            // Optional: Reset form
            setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            });

        } catch (err) {
            alert(err.message);
        }
    };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-emerald-200 to-green-300 px-4 font-sans">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-emerald-100">
        {/* Tabs */}
        <div className="flex mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 rounded-l-xl text-sm font-semibold transition ${
              isLogin
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-emerald-50 text-slate-600 hover:bg-emerald-100'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 rounded-r-xl text-sm font-semibold transition ${
              !isLogin
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-emerald-50 text-slate-600 hover:bg-emerald-100'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-slate-800">
          {!isLogin && (
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl bg-gray-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
            </div>
          )}
          <div>
            <input
              type="email"
              name="email"
              placeholder="00xxx000@nith.ac.in"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl bg-gray-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              required
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl bg-gray-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              required
            />
          </div>
          {!isLogin && (
            <div>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl bg-gray-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white font-semibold py-2 rounded-xl hover:bg-emerald-700 transition-all duration-200"
          >
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center text-slate-500 mt-6">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-emerald-600 hover:underline font-medium"
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
