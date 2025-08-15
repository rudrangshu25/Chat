import React from 'react'
import { useState, useRef } from 'react';
import {useChatStore} from '../store/useChatStore.js';
import {X ,Image, Send} from 'lucide-react';
import { toast } from "react-hot-toast";

const MessageInput = () => {
  const [text, setText] = useState('');
  const[imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const{sendMessage} = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if(!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  }
  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  const handleSendMessage = async(e) => {
    e.preventDefault();
    if(!text.trim() && !imagePreview) return;

    try {
      await sendMessage({text,image:imagePreview});

      setText('');
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error(error);    
    }
  }

  return (
    <div className="p-4 w-full">
      {imagePreview && (
        <div className="mb-4 flex items-center gap-2">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="size-16  rounded-lg border-zinc-700 object-cover"
            />
            <button
              onClick={removeImage}
              className="absolute -top-1.5 -right-1.5 bg-base-300 rounded-full p-1.5 flex items-center justify-center"
              type="button"
            >
              <X className="size-3" />
            </button>
          </div>
        </div>
      )}
      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Type a message ...."
            className=" w-full input input-bordered  rounded-lg flex-1 input-sm sm:input-md"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            className="hidden"
          />
          <button
            type="button"
            className={`hidden sm:flex btn btn-circle${imagePreview ? "text-emerald-500" : "text-zinc-500"}`
            }
            onClick={() => fileInputRef.current?.click()}
          >
            <Image className="size-4" />
          </button>
        </div>
        <button
          type="submit"
          className="btn btn-circle btn-primary"
          disabled={!text.trim() && !imagePreview}
        >
          <Send className="size-5" />
        </button>
      </form>
    </div>
  );
}

export default MessageInput