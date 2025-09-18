import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import moment from "moment";
import { Search,Sun  } from "lucide-react";

const Sidebar = () => {
  const { chats, setSelectedChat, theme, setTheme, user, navigate } =
    useAppContext();
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col h-screen min-w-72 p-5 left-0 z-[1] ">
      {/* Logo */}
      <div className="flex items-center">
        <img src="neugpt.png" alt="NeuGPT" className="w-20 max-w-35" />
        <div className="ml-2">
          {/* Gradient background behind text */}
          <h1 className="text-3xl font-bold text-fade">NeuGPT</h1>
          <p className="text-gray-500 dark:text-gray-300 text-sm">
            Intelligent AI Assistant
          </p>
        </div>
      </div>

      {/* New Chat */}
      <button className="flex justify-center items-center w-full py-2 mt-2 text-white text-sade text-sm rounded-md cursor-pointer">
        <span className="mr-2 text-xl">+</span>New Chat
      </button>

      {/* Search */}
      <div className="flex items-center gap-2 p-2 mt-2 border border-gray-400 dark:border-white/20 rounded-md">
        <Search className="w-4 h-4 text-gray-500 dark:text-white" />
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          type="text"
          placeholder="Search Conversations"
          className="text-xs placeholder:text-gray-400 dark:placeholder:text-gray-300 outline-none"
        />
      </div>

      {/* Recent Chats */}
      {chats.length > 0 && (
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-100">
          Recent Chats
        </p>
      )}
      <div className="flex-1 overflow-y-scroll mt-1 text-sm space-y-3">
        {chats
          .filter((chat) => {
            const text = chat.messages[0]?.content || chat.name || "";
            return text.toLowerCase().includes(search.toLowerCase());
          })
          .map((chat) => (
            <div
              key={chat._id}
              onClick={() => setSelectedChat(chat)}
              className="p-1 px-4 dark:bg-[#57317C]/10 border border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between group"
            >
              <div>
                <p className="truncate w-full text-gray-800 dark:text-gray-200">
                  {chat.messages.length > 0
                    ? chat.messages[0].content.slice(0, 32)
                    : chat.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-[#B1A6C0]">
                  {moment(chat.updatedAt).fromNow()}
                </p>
              </div>
              <img
                src={assets.bin_icon}
                className="hidden group-hover:block w-4 cursor-pointer dark:invert"
                alt="delete"
              />
            </div>
          ))}
      </div>

      {/* Community */}
      <div
        onClick={() => navigate("/community")}
        className="flex items-center gap-2 p-3 mt-10 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all"
      >
        <img
          src={assets.gallery_icon}
          className="w-4 dark:invert"
          alt="community"
        />
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Community Images
        </p>
      </div>

      {/* Credits */}
      <div
        onClick={() => navigate("/credits")}
        className="flex items-center gap-2 p-2 mt-1 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all"
      >
        <img
          src={assets.diamond_icon}
          className="w-5 dark:invert"
          alt="credits"
        />
        <div className="flex flex-col text-sm">
          <p className="text-gray-800 dark:text-gray-200">
            Credits : {user?.credits}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Purchase credits to use NeuGPT
          </p>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="flex items-center justify-between gap-2 p-3 mt-1 border border-gray-300 dark:border-white/15 rounded-md">
        <div className="flex items-center gap-2 text-sm">
          <Sun className="dark:invert"/>
          <p className="text-gray-800 dark:text-gray-200">Dark Mode</p>
        </div>
        <label className="relative inline-flex cursor-pointer">
          <input
            onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
            type="checkbox"
            className="sr-only peer"
            checked={theme === "dark"}
          />
          <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all"></div>
          <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-2"></span>
        </label>
      </div>
      {/* User Account */}
      <div
        className="flex items-center gap-2 p-3 mt-1 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all group"
      >
        <img
          src={assets.user_icon}
          className="w-7 rounded-full "
          alt="User Account"
        />
        <p className="flex-1 text-sm text-gray-700 dark:text-gray-300">
          Community Images
        </p>
      </div>
    </div>
  );
};

export default Sidebar;