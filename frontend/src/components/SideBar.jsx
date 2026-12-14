import React from 'react'
import { Coins, LogOut, Menu, MessageSquare, PanelLeftIcon, PanelRight, PenBoxIcon, PenSquare, Plus, User, X, Settings } from "lucide-react"
import { useState } from 'react'
import { useEffect } from 'react'
import { getConversations } from '../features/getConversations'
import { useDispatch, useSelector } from 'react-redux'
import { addConversation, setConversations, setSelectedConversation } from '../redux/conversationSlice'

import { createConversation } from '../features/createConversation'
import logOut from '../features/logOut'
import { setUserData } from '../redux/userSlice'
import BillingDrawer from './BillingDrawer'
function SideBar() {
    const [collapsed, setCollapsed] = useState(false)
    const dispatch = useDispatch()
    const [imageError, setImageError] = useState(false)
    const { conversations, selectedConversation } = useSelector(state => state.conversation)
    const { userData } = useSelector(state => state.user)
    const [showBilling, setShowBilling] = useState(false)
    const [showMcpConnectors, setShowMcpConnectors] = useState(false) // mcp connector
    const [mobileOpen, setMobileOpen] = useState(false)
    useEffect(() => {
        const getConv = async () => {
            const data = await getConversations()
            dispatch(setConversations(data))
            console.log(userData)
        }
        getConv()
    }, [userData?._id])

    const handleCreateConversation = async () => {
        try {
            const data = await createConversation()
            dispatch(addConversation(data))
        } catch (error) {
            console.error("Failed to create conversation:", error.response?.data || error)
        }
    }



    if (collapsed) {
        return (
            <div className='hidden lg:flex flex-col items-center w-[56px] h-screen bg-[#0d0f14] border-r border-white/[0.06] py-4 gap-1 shrink-0'>
                <button className='flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer mb-1'
                    onClick={() => setCollapsed(false)}
                >
                    <PanelRight />
                </button>

                <button
                    className='flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer '
                    onClick={() => dispatch(setSelectedConversation(null))}
                >
                    <Plus size={17} />
                </button>

                <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-5'>
                    {conversations.map((conv, i) => {
                        const isActive = selectedConversation?._id == conv?._id
                        return (
                            <div
                                onClick={() => dispatch(setSelectedConversation(conv))}
                                className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150
                ${isActive ? "bg-indigo-500/10 border-indigo-500/[0.18]"
                                        : "bg-transparent border-transparent"}`}>
                                <div className={`flex items-center justify-center shrink-0 w-[20px] h-[20px] rounded-lg transition-colors duration-150
                ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-white/[0.05] text-slate-500"}`}>
                                    <MessageSquare size={13} />
                                </div>


                            </div>
                        )
                    })}

                </div>

                <div className='"relative shrink-0'>
                    {
                        (userData?.avatar && !imageError)
                            ?
                            <img
                                className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25'
                                src={userData?.avatar}
                                alt={"image"}
                                onError={() => setImageError(true)} />
                            :
                            <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
                                <User size={15} className="text-slate-400" />
                            </div>

                    }

                </div>


            </div>
        )
    }


    return (
        <>

            <button className='lg:hidden fixed top-3.5 left-4 z-50 flex items-center justify-center w-8 h-8 rounded-lg bg-[#0d0f14] border border-white/[0.06] text-slate-400 hover:text-slate-200 transition-colors duration-150 cursor-pointer' onClick={() => setMobileOpen(true)}>
                <Menu size={14} />
            </button>

            {mobileOpen && <div onClick={() => setMobileOpen(false)} className='lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm' />}



            <div className={` fixed lg:static inset-y-0 left-0 z-50
        w-[270px] h-screen shrink-0
        bg-[#0d0f14] border-r border-white/[0.06]
        transition-transform duration-250
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
`}
            >



                <div className='flex flex-col h-full'>
                    <div className='flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]'>
                        <div className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
                            onClick={() => setCollapsed(true)}
                        >
                            <PanelLeftIcon />
                        </div>

                        <button onClick={() => setMobileOpen(false)}
                            className="lg:hidden flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer"
                        >
                            <X />
                        </button>
                        <span className='text-[16px] font-semibold text-slate-100 tracking-tight flex-1'>
                            LuminousAI
                        </span>
                        <span className='text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide'>{userData?.plan || "free"}</span>
                        <button className='flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
                            onClick={() => dispatch(setSelectedConversation(null))}>
                            <PenSquare size={14} />
                        </button>
                    </div>

                    <div className='px-4 pt-4 pb-1'>
                        <button className='w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150'
                            onClick={() => dispatch(setSelectedConversation(null))}
                        >
                            <Plus size={15} />
                            New Chat
                        </button>
                    </div>

                    {conversations.length == 0
                        ?
                        <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
                            No Recent Conversations
                        </div>
                        :
                        (
                            <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
                                Recents
                            </div>
                        )}


                    <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                        {conversations?.map((conv, i) => {
                            const isActive = selectedConversation?._id == conv?._id
                            return (
                                <div
                                    onClick={() => dispatch(setSelectedConversation(conv))}
                                    className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150
                ${isActive ? "bg-indigo-500/10 border-indigo-500/[0.18]"
                                            : "bg-transparent border-transparent"}`}>
                                    <div className={`flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-lg transition-colors duration-150
                ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-white/[0.05] text-slate-500"}`}>
                                        <MessageSquare size={13} />
                                    </div>
                                    <span className={`text-[13px] font-medium truncate ${isActive ? "text-slate-100" : "text-slate-300"}`}>
                                        {conv?.title || "New Chat"}
                                    </span>

                                </div>
                            )
                        })}

                    </div>

                    <div className='mx-2.5 h-px bg-white/[0.06]' />
                    <div className='px-3.5 py-3.5'>
                        {userData ? (
                            <div className='flex items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-colors duration-150'>
                                <div className='"relative shrink-0'>
                                    {
                                        (userData?.avatar && !imageError)
                                            ?
                                            <img
                                                className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25'
                                                src={userData?.avatar}
                                                alt={"image"}
                                                onError={() => setImageError(true)} />
                                            :
                                            <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
                                                <User size={15} className="text-slate-400" />
                                            </div>

                                    }

                                </div>
                                <div className='flex-1 min-w-0'>
                                    <p className='text-[13.5px] font-semibold text-slate-100 truncate'>{userData?.name || "user"}</p>
                                    <p className='text-[11px] text-slate-600 mt-px'>{`${userData?.plan}` || "free plan"} </p>
                                </div>
                                <div className='flex gap-1'>
                                    <button
                                        onClick={() => setShowBilling(true)}
                                        className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-yellow-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'>
                                        <Coins size={16} />
                                    </button>
                                    <button className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'
                                        onClick={() => {
                                            logOut();
                                            dispatch(setUserData(null))
                                        }}
                                    >
                                        <LogOut size={16} />
                                    </button>

                                    <button
                                        aria-label="MCP connectors"
                                        title="MCP connectors"
                                        onClick={() => setShowMcpConnectors(true)}
                                        className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'
                                    >
                                        <Settings size={16} />
                                    </button>


                                </div>
                            </div>)
                            :
                            <button className='w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-200 bg-white/[0.05] border border-white/[0.08] rounded-xl py-[11px] cursor-pointer hover:bg-white/[0.08] transition-colors duration-150'>
                                Login
                            </button>}
                    </div>
                </div>

            </div>


            <BillingDrawer
                open={showBilling}
                onClose={() => setShowBilling(false)}
            />

            {showMcpConnectors && (
                <div
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setShowMcpConnectors(false)
                    }}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="mcp-connectors-title"
                        className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#13151c] p-5 shadow-2xl"
                    >
                        <div className="mb-5 flex items-start justify-between gap-4">
                            <div>
                                <h2 id="mcp-connectors-title" className="text-base font-semibold text-slate-100">MCP connectors</h2>
                                <p className="mt-1 text-xs text-slate-500">Connectors available to your assistant.</p>
                            </div>
                            <button
                                aria-label="Close MCP connectors"
                                onClick={() => setShowMcpConnectors(false)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg border-0 bg-transparent text-slate-500 hover:bg-white/[0.06] hover:text-slate-200"
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="rounded-xl border border-dashed border-white/[0.1] px-4 py-8 text-center">
                            <p className="text-sm font-medium text-slate-300">No MCP connectors configured</p>
                            {/* <p className="mt-1.5 text-xs leading-5 text-slate-500">Configured MCP connectors will be listed here.</p> */}
                            <p className="mt-1.5 text-xs leading-5 text-slate-500">Feature is not developed yet.</p>
                        </div>
                    </section>
                </div>
            )}

        </>
    )




}

export default SideBar
