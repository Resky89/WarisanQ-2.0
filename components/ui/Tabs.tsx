'use client';

import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTabId?: string;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, defaultTabId, className = '' }) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId || tabs[0]?.id);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0];

  return (
    <div className={`flex flex-col w-full ${className}`}>
      {/* Tab Navigation */}
      <div className="flex border-b border-[#212529]/10 bg-white rounded-t-2xl p-1 gap-1">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              className={`flex-1 py-3 text-center text-base font-semibold rounded-xl transition-all duration-200 focus:outline-none ${
                isActive
                  ? 'bg-[#212529] text-white shadow-sm'
                  : 'text-[#212529]/75 hover:bg-[#212529]/5'
              }`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel Content */}
      <div className="bg-white border-x border-b border-[#212529]/10 rounded-b-2xl p-6 min-h-[300px]">
        {activeTab?.content}
      </div>
    </div>
  );
};
