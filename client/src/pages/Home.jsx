import React, { useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import LoginModel from '../components/LoginModel'
import { useDispatch, useSelector } from 'react-redux'
import { Coins } from 'lucide-react'
import axios from 'axios'
import { serverUrl } from '../App'
import { setUserData } from '../redux/userSlice'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const highlights = [
        "AI Generated Code",
        "Fully Responsive Layouts",
        "Production Ready Output",
    ]

    const [openLogin, setOpenLogin] = useState(false)
    const { userData } = useSelector(state => state.user)
    const [openProfile, setOpenProfile] = useState(false)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true })
            dispatch(setUserData(null))
            setOpenProfile(false)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='relative min-h-screen bg-[#040404] text-white overflow-hidden'>

            {/* NAVBAR */}
            <motion.div
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className='fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10'
            >
                <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>

                    <div className='text-lg font-semibold'>
                        GenWeb.ai
                    </div>

                    <div className='flex items-center gap-5'>

                        <div
                            className='hidden md:inline text-sm text-zinc-400 hover:text-white cursor-pointer'
                            onClick={() => navigate("/pricing")}
                        >
                            Pricing
                        </div>

                        {userData && (
                            <div
                                className='hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm cursor-pointer hover:bg-white/10 transition'
                                onClick={() => navigate("/pricing")}
                            >
                                <Coins size={14} className='text-yellow-400' />
                                <span className='text-zinc-300'>Credits</span>
                                <span>{userData.credits}</span>
                                <span className='font-semibold'>+</span>
                            </div>
                        )}

                        {!userData ? (
                            <button
                                onClick={() => setOpenLogin(true)}
                                className='px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-sm'
                            >
                                Get Started
                            </button>
                        ) : (

                            // PROFILE SECTION
                            <div className="relative flex items-center">

                                {/* PROFILE BUTTON */}
                                <button
                                    className='flex items-center gap-3 px-3 py-1.5 rounded-full hover:bg-white/10 transition'
                                    onClick={() => setOpenProfile(!openProfile)}
                                >
                                    <img
                                        src={userData?.avatar || `https://ui-avatars.com/api/?name=${userData?.name}`}
                                        onError={(e) => {
                                            e.target.src = `https://ui-avatars.com/api/?name=${userData?.name}`
                                        }}
                                        alt="avatar"
                                        className="w-9 h-9 rounded-full border border-white/20 object-cover hover:scale-105 transition"
                                    />

                                    <span className="text-sm font-medium text-zinc-200 max-w-[120px] truncate">
                                        {userData.name}
                                    </span>
                                </button>

                                {/* DROPDOWN */}
                                <AnimatePresence>
                                    {openProfile && (
                                        <motion.div
                                            initial={{ y: -10, opacity: 0, scale: 0.95 }}
                                            animate={{ y: 0, opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                            className='absolute right-0 top-12 w-64 z-50 rounded-xl bg-[#0b0b0b] border border-white/10 shadow-2xl overflow-hidden'
                                        >

                                            {/* USER INFO */}
                                            <div className='flex items-center gap-3 px-4 py-4 border-b border-white/10'>
                                                <img
                                                    src={userData?.avatar}
                                                    onError={(e) => {
                                                        e.target.src = `https://ui-avatars.com/api/?name=${userData?.name}`
                                                    }}
                                                    alt="avatar"
                                                    className="w-10 h-10 rounded-full border border-white/20 object-cover"
                                                />
                                                <div className='flex flex-col'>
                                                    <p className='text-sm font-semibold truncate'>{userData.name}</p>
                                                    <p className='text-xs text-zinc-500 truncate'>{userData.email}</p>
                                                </div>
                                            </div>

                                            {/* MOBILE CREDITS */}
                                            <button className='md:hidden w-full px-4 py-3 flex items-center gap-2 text-sm border-b border-white/10 hover:bg-white/5'>
                                                <Coins size={14} className='text-yellow-400' />
                                                <span className='text-zinc-300'>Credits</span>
                                                <span>{userData.credits}</span>
                                                <span className='font-semibold'>+</span>
                                            </button>

                                            {/* DASHBOARD */}
                                            <button
                                                className='w-full px-4 py-3 text-left text-sm hover:bg-white/5'
                                                onClick={() => {
                                                    navigate("/dashboard")
                                                    setOpenProfile(false)
                                                }}
                                            >
                                                Dashboard
                                            </button>

                                            {/* LOGOUT */}
                                            <button
                                                className='w-full px-4 py-3 text-left text-sm text-red-400 hover:bg-white/5'
                                                onClick={handleLogout}
                                            >
                                                Logout
                                            </button>

                                        </motion.div>
                                    )}
                                </AnimatePresence>

                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* HERO SECTION */}
            <section className='pt-44 pb-32 px-6 text-center'>
                <motion.h1
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className='text-5xl md:text-7xl font-bold tracking-tight'
                >
                    Build Stunning Websites <br />
                    <span className='bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent'>
                        With AI
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className='mt-8 max-w-2xl mx-auto text-zinc-400 text-lg'
                >
                    Describe your idea and let AI generate a modern,
                    responsive production-ready website.
                </motion.p>

                <button
                    className='px-10 py-4 rounded-xl bg-white text-black font-semibold hover:scale-105 transition mt-12'
                    onClick={() => navigate("/dashboard")}
                >
                    {userData ? "Go to Dashboard" : "Get Started"}
                </button>
            </section>

            {/* FEATURES */}
            <section className='max-w-7xl mx-auto px-6 pb-32'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
                    {highlights.map((h, i) => (
                        <motion.div
                            key={i}
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className='rounded-2xl bg-white/5 border border-white/10 p-8'
                        >
                            <h1 className='text-xl font-semibold mb-3'>{h}</h1>
                            <p className='text-sm text-zinc-400'>
                                GenWeb.ai builds real websites - clean code,
                                animations, responsive and scalable structure.
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* FOOTER */}
            <footer className='border-t border-white/10 py-10 text-center text-sm text-zinc-500'>
                &copy; {new Date().getFullYear()} GenWeb.ai
            </footer>

            {openLogin && (
                <LoginModel open={openLogin} onclose={() => setOpenLogin(false)} />
            )}

        </div>
    )
}

export default Home