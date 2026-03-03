// LoginForm.js
import React, { useState } from 'react';
function LoginForm() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
// Handle form submission
const handleSubmit = (e) => {
e.preventDefault();
// Basic validation
if (!username || !password) {
setError('Please enter both username and password');
return;
}
setError(''); // Clear error
console.log('Username:', username);
console.log('Password:', password);
// Further authentication logic here
};
return (
<div className="login-form">
<h2>Login</h2>
{error && <p className="error">{error}</p>}
<form onSubmit={handleSubmit}>
<div>
<label>Username:</label>
<input
type="text"
value={username}
onChange={(e) => setUsername(e.target.value)}
placeholder="Enter username"
/>
</div>
<div>
<label>Password:</label>
<input
type="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
placeholder="Enter password"
/>
</div>
<button type="submit">Login</button>
</form>
</div>
);
}
export default LoginForm;