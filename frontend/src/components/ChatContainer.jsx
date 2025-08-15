import React from 'react'
import { useEffect , useRef } from 'react';
import {useChatStore} from '../store/useChatStore.js';
import ChatHeader from './ChatHeader.jsx';
import MessageSkeleton from './skeletons/MessageSkeleton.jsx';
import MessageInput from './MessageInput.jsx';
import {useAuthStore} from '../store/useAuthStore.js';
import { formatMessageTime } from '../lib/utils.js';


const ChatContainer = () => {
  const {messages, isMessagesLoading, getMessages ,selectedUser,subscribeToMessages,unsubscribeFromMessages} = useChatStore();
  const {authUser} = useAuthStore();
  const messageEndRef =useRef(null);
  useEffect(() => {
      if (selectedUser) {
          getMessages(selectedUser._id);
          subscribeToMessages();
      }

      return () => {
        unsubscribeFromMessages();
      };
  }, [selectedUser, getMessages , subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if(messageEndRef.current&&messages){
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);


  if(isMessagesLoading){
    return <MessageSkeleton/>
  }
  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <ChatHeader />
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`chat ${
              message.senderId.toString() === authUser._id.toString() ? "chat-end" : "chat-start"}`
            }
            ref={messageEndRef}
          >
            <div className="chat-image avatar">
              <div className="size-10 rounded-full">
                <img
                  src={
                    message.senderId.toString() === authUser._id.toString()
                      ? authUser.profilePic || "/avatar.png"
                      : selectedUser.profilePic || "/avatar.png"
                  }
                  alt="profile-pic"
                />
              </div>
            </div>
            <div className="chat-header mb-1">
              <time className="text-xs opacity-50 ml-1">{formatMessageTime(message.createdAt)}</time>
            </div>
            <div className="chat-bubble flex flex-col">
              {message.image && (
                <img
                  src={message.image}
                  alt="message-image"
                  className="sm:max-w-[200px] mb-2 rounded-md"
                />
              )}
              {message.text && <p>{message.text}</p>}
            </div>
          </div>
        ))}
      </div>
     
      <MessageInput />
    </div>
  );
}

export default ChatContainer