import React from 'react'
import {MessageSquare} from 'lucide-react';

const NoChatSelected = () => {
  return (
    <div className="w-full  flex  flex-1 flex-col justify-center items-center p-16 bg-base-100/50">
        <div className="max-w-md space-y-6 text-center">
            <div className="flex justify-center gap-4 mb-4">
                <div className="relative">
                    <div className="size-16 rounded-2xl bg-primary/10 flex justify-center items-center animate-bounce">
                        <MessageSquare className="size-8 text-primary" />
                    </div>
                </div>
            </div>
            <h2 className='text-2xl font-bold'>Select a chat to start messaging</h2>
            <p className="text-base-content/60">Click on a chat in the sidebar to start a conversation</p>
        </div>
    </div>
  )
};

export default NoChatSelected