import React, { useContext, useRef, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { IoMdSend } from "react-icons/io";
import { Axios } from '../../utils/Axiox';

const PopUpChat = () => {
    const [chatMessage, setChatMessage] = useState([]);
    const [inputMessage, setInputMessage] = useState("");
    const [isBotTyping, setIsBotTyping] = useState(false); // 👈 New state

    const { enableChat, SetEnableChat } = useContext(AppContext);
    const scrollRef = useRef(null);

    // ✅ Fetch chat messages
    const getChatMessages = async () => {
        try {
            const { data } = await Axios.get(`/user/getCahtMessages`);
            setChatMessage(data?.message || []);
        } catch (error) {
            console.error('Error fetching chat messages:', error);
        }
    };

    // ✅ Scroll to bottom when messages change
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [chatMessage, isBotTyping]);

    useEffect(() => {
        getChatMessages();
    }, []);

    // ✅ Send user message
    const sendMessage = async () => {
        if (!inputMessage.trim()) return;

        const newUserMessage = {
            text: {
                user: inputMessage,
                bot: null // 👈 No bot reply yet
            }
        };

        setChatMessage(prev => [...prev, newUserMessage]);
        setInputMessage("");
        setIsBotTyping(true); // 👈 Start typing animation

        try {
            const { data } = await Axios.post(`/user/chatwithAI`, {
                questionMessage: inputMessage
            });

            const botReply = data?.replay || "Sorry, I don’t have information about that yet!";

            // ⏳ Wait 1 second to simulate typing delay
            setTimeout(() => {
                setChatMessage(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1].text.bot = botReply;
                    return updated;
                });
                setIsBotTyping(false); // ✅ Stop typing
            }, 2000);

        } catch (error) {
            console.error("Error sending message:", error);
            setChatMessage(prev => {
                const updated = [...prev];
                updated[updated.length - 1].text.bot = "Error: message not sent.";
                return updated;
            });
            setIsBotTyping(false);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50">
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

            {/* Chat Box */}
            <div className="relative bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md z-50 animate-fadeIn">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-[#5d1be5]">Chat With AI</h2>
                    <button
                        className="text-gray-500 hover:text-red-500 text-xl"
                        onClick={() => SetEnableChat(false)}
                    >
                        ✕
                    </button>
                </div>

                <div className="max-w-md mx-auto p-4 border text-center rounded-xl shadow-lg bg-gray-50">
                    <p className="text-gray-400 text-xs italic font-extrabold mb-4">
                        Here, you can interact with our AI chatbot <span className='not-italic text-2xl'>🤖</span> — your friendly guide to explore our website and company, helping you
                        make a smarter, more delightful purchase. Thank you!
                    </p>

                    {/* Chat messages */}
                    <div className="h-[300px] max-h-[300px] overflow-y-scroll hide-scrollbar space-y-3 px-4 py-2">
                        {chatMessage.map((msg, index) => (
                            <div key={index} className="mb-2">
                                {/* User message (Right) */}
                                {msg.text.user && (
                                    <div className="flex justify-end my-2">
                                        <div className="px-3 py-2 rounded-2xl max-w-xs w-fit bg-gray-200 text-gray-800 rounded-br-sm">
                                            {msg.text.user}
                                        </div>
                                    </div>
                                )}

                                {/* Bot message (Left) */}
                                {msg.text.bot && (
                                    <div className="flex justify-start my-2">
                                        <div className="px-3 py-2 rounded-2xl max-w-xs w-fit bg-green-300 text-gray-700  rounded-bl-sm">
                                            {msg.text.bot}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Typing animation */}
                        {isBotTyping && (
                            <div className="flex justify-start items-end mb-1">
                                <div className="px-3 py-2 rounded-2xl max-w-xs w-fit bg-blue-500 text-gray-800 rounded-bl-sm flex items-center">
                                    <div className="flex space-x-1 pb-[2px]">  {/* 👈 pb added to lower the dots slightly */}
                                        <div className="w-2 h-2 bg-gray-200 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-200 rounded-full animate-bounce delay-150"></div>
                                        <div className="w-2 h-2 bg-gray-200 rounded-full animate-bounce delay-300"></div>
                                    </div>
                                </div>
                            </div>

                        )}

                        {/* Scroll-to-bottom anchor */}
                        <div ref={scrollRef} />
                    </div>

                    {/* Input box */}
                    <div className="mt-4 flex gap-2">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                            className="flex-1 px-3 py-1 text-sm border rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <button
                            className="text-sm bg-[#4dd91a] text-gray-700 px-3 py-1 rounded-full flex items-center justify-center"
                            onClick={sendMessage}
                        >
                            <IoMdSend size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PopUpChat;
