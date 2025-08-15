import React from 'react'
import {Users} from 'lucide-react';

const SidebarSkeleton = () => {
    const skeletonContacts= Array(8).fill(null);
  return (
    <aside className="h-full w-20 lg:w-72 border-r border-blue-300 flex flex-col transition-all duration-200">
      <div className="border-b border-base-300 p-5 w-full">
        <div className="flex gap-2 items-center">
          <Users className="size-6" />
          <span className="font-bold hidden lg:block">Contacts</span>
        </div>
      </div>

      <div className="w-full py-3 overflow-y-auto">
        {skeletonContacts.map((_, index) => (
          <div key={index} className="w-full p-3 gap-3 flex items-center">
            <div className="relative mx-auto lg:mx-0">
                <div className="skeleton size-12 rounded-full"/>
            </div>

            <div className="hidden lg:block text-left flex-1 min-w-0">
                <div className="skeleton h-4 w-32 mb-2"/>
                <div className="skeleton h-3 w-16"/>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default SidebarSkeleton