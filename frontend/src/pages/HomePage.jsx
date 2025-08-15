import React from 'react'
import {useChatStore} from '../store/useChatStore.js';
import Sidebar from '../components/Sidebar.jsx';
import NoChatSelected from '../components/NoChatSelected.jsx';
import ChatContainer from '../components/ChatContainer.jsx';

const HomePage = () => {
  const {selectedUser} = useChatStore();
  return (
    <div className="h-screen bg-base-200">
      <div className="flex justify-center items-center pt-20 px-4">
        <div className="bg-base-100  rounded-lg shadow-lg max-w-6xl w-full h-[80vh]">
          <div className="flex rounded-lg h-full overflow-hidden">
            <Sidebar/>
            {!selectedUser ? <NoChatSelected/> : <ChatContainer/>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage