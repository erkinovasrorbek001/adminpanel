import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { Alert, Snackbar } from '@mui/material';
import styles from '../styles/Header.module.css'
function Login() {
  const [phone, setphone] = useState('');
  const [password, setpassword] = useState('');
  const [alert, setAlert] = useState({ open: false, type: '', message: '' }); // ✅ Snackbar holati
  const router = useRouter();

  const Login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('https://testpsyedu.limsa.uz/auth/login', {
        phone,
        password,
      });

      console.log(res?.data.access_token);
      localStorage.setItem('token', res.data.access_token);

      
      setAlert({
        open: true,
        type: 'success',
        message: 'Kirish muvaffaqiyatli!',
      });

     
      setTimeout(() => {
        router.push('/Dashboard');
      }, 1500);
    } catch (err) {
      console.log(err);
      setAlert({
        open: true,
        type: 'error',
        message: 'Login yoki parol xato!',
      });
    }
  };


  const handleClose = () => {
    setAlert({ ...alert, open: false });
  };

  return (
    <div className="max-w-[500px] mx-auto mt-30">
    
      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // 👉 yuqori o'ngda
      >
        <Alert onClose={handleClose} severity={alert.type} variant="filled">
          {alert.message}
        </Alert>
      </Snackbar>

      <form
        onSubmit={Login}
        className=" border-gray-300 flex flex-col items-center justify-center h-[300px] rounded-lg shadow-lg p-8 bg-white"
      >
        <h1 className={`${styles.Header__title} mx-auto font-bold uppercase text-[30px] space-x-50 text-red-600`}>
         
          Registratsiya
        </h1>
        <input
          type="text"
          value={phone}
          onChange={(e) => setphone(e.target.value)}
          placeholder="Telefon raqam"
          className=" border-gray-300 px-4 py-3 mt-4 rounded-lg w-[90%] uppercase shadow-md duration-700 focus:shadow-lg outline-none"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
          placeholder="Parol"
          className=" border-gray-300 px-4 py-3 mt-4 rounded-lg w-[90%] uppercase outline-none duration-700 shadow-lg focus:shadow-lg"
          required
        />
        <button
          type="submit"
          className="mt-6 bg-blue-600 text-white px-6 py-2 w-[90%] rounded-lg hover:shadow-xl hover:bg-blue-700 transition duration-200"
        >
          Kirish
        </button>
      </form>
    </div>
  );
}

export default Login;
