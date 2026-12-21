import { signInWithPopup } from 'firebase/auth'
import React, { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { auth, googleProvider } from '../utils/firebase'
import api from '../utils/axios'
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import SideBar from '../components/SideBar';
import ChatArea from '../components/ChatArea';
import Artifact from '../components/Artifact';

function Home() {
    const [theme, setTheme] = useState(() => localStorage.getItem('luminos-theme') || 'dark')

    const toggleTheme = () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark'
        localStorage.setItem('luminos-theme', nextTheme)
        setTheme(nextTheme)
    }

    const { userData } = useSelector(state => state.user)
    const dispatch = useDispatch()
    console.log(userData)
    const handleLogin = async (token) => {
        try {
            const { data } = await api.post("/api/auth/login", { token })
            dispatch(setUserData(data.user))
        } catch (error) {
            console.log(error)
        }
    }


    const googleLogin = async () => {
        try {
            const data = await signInWithPopup(auth, googleProvider)
            const token = await data.user.getIdToken()
            console.log(token)
            await handleLogin(token)
            console.log(data)
        } catch (error) {
            console.log("Google login error:", error)
        }
    }
    return (
        <div data-theme={theme} className='h-screen flex bg-[#0d0f14] text-white overflow-hidden'>

            <button
                type='button'
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                aria-pressed={theme === 'light'}
                className='fixed top-3 right-4 z-[60] flex items-center gap-2 rounded-xl border border-white/10 bg-[#13151c] px-3 py-2 text-xs font-medium text-slate-300 shadow-lg transition-colors hover:bg-white/[0.08]'
            >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            </button>

            <SideBar />
            <ChatArea />
            <Artifact theme={theme} />



            {!userData && <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur'>
                <div className='w-[340px] bg-[#13151c] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5'>
                    <div className='flex flex-col gap-1'>
                        <h2 className='text-[17px] font-semibold text-slate-100 tracking-tight'>Welcome to Luminos AI Chatbot</h2>
                        <p className='text-[13px] text-slate-500'>Please login to continue using the app.</p>
                    </div>

                    <button className='w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-black/90 bg-white hover:bg-gray-200  transition-all duration-150 cursor-pointer' onClick={googleLogin}>
                        <FcGoogle size={15} />
                        Continue With Google
                    </button>
                </div>
            </div>}

        </div>
    )
}

export default Home
