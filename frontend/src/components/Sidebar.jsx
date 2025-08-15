import React from "react";
import { useChatStore } from "../store/useChatStore.js";
import { useEffect , useState } from "react";
import SidebarSkeleton from "./skeletons/SidebarSkeleton.jsx";
import {useAuthStore} from "../store/useAuthStore.js";
import { Users } from "lucide-react";


const Sidebar = () => {
  const { users, isUsersLoading, setSelectedUser, selectedUser, getUsers } =
    useChatStore();
const{onlineUsers} = useAuthStore();
const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = showOnlineOnly ? users.filter(user => onlineUsers.includes(user._id)) : users;

  if (isUsersLoading) {
    return <SidebarSkeleton />;
  }
  return (
    <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
      <div className="border-b border-base-300 p-5 w-full">
        <div className="flex gap-2 items-center">
          <Users className="size-6" />
          <span className="font-bold hidden lg:block">Contacts</span>
        </div>
        <div className="lg:flex  hidden items-center mt-3">
          <label className="cursor-pointer  flexitems-center gap-2">
            <input className="checkbox checkbox-sm" type="checkbox" checked={showOnlineOnly} onChange={(e) => setShowOnlineOnly(e.target.checked)}/>
            <span className="text-sm">Show Online Only</span>
          </label>
          <span className="text-xs text-zinc-500">({onlineUsers.length-1}online)</span>
        </div>
      </div>

        <div className="w-full py-3 overflow-y-auto">
          {filteredUsers.map((user) => (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`w-full p-3 gap-3 flex items-center hover:bg-base-300 transition-colors ${
                selectedUser?._id === user._id
                  ? "bg-base-300 ring-1 ring-base-300"
                  : ""
              }`}
            >
              <div className="relative mx-auto lg:mx-0">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.fullName}
                  className="size-12  object-cover rounded-full"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-0 right-0 bg-green-500 rounded-full size-2 ring-2 ring-zinc-500" />
                )}
              </div>
              <div className="hidden lg:block text-left flex-1 min-w-0">
                <div className=" font-medium truncate">{user.fullName}</div>
                <div className="text-zinc-400 text-sm">
                  {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                </div>
              </div>
            </button>
          ))}
          {filteredUsers.length === 0 && (
            <div className="text-center text-zinc-400 py-4">No Online users found</div>
          )}
        </div>
    </aside>
  );
};

export default Sidebar;
