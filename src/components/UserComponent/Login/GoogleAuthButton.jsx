import React from "react";
import { Button } from "@/components/ui/button";
import { FaGoogle } from "react-icons/fa";
import { useNavigate, useLocation } from 'react-router-dom';
import { auth, googleProvider } from '@/FireBase/fireBase.js'
import { signInWithPopup } from 'firebase/auth';
import { useDispatch } from "react-redux";
import { UserLogin } from "@/Redux/userSlice";
import { loginWithGoogle } from "@/api/User/authApi.js";
import { message } from "antd";
import "antd/dist/reset.css"; 

const GoogleAuthButton = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleGoogleSignIn = async()=>{
    try{
       const result =  await signInWithPopup(auth,googleProvider)
       const response = await loginWithGoogle(result?.user.displayName,result?.user.email);
        if(response.success)
        {
          dispatch(UserLogin({name:result?.user.displayName,email:result?.user.email}))
          message.success(response.message)
          const from = location.state?.from || '/'
          navigate(from, { replace: true })
        }
    }
    catch(err){
        message.error(err?.message || "Google sign-in failed. Please try again.")
    }
  }

  return (
    <Button
      onClick={handleGoogleSignIn}
      className="w-full bg-black hover:bg-gray-800 text-white"
    >
       <FaGoogle size={24} />
      Sign in with Google
    </Button>
  );
};

export default GoogleAuthButton;
