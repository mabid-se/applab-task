import React from "react";
import CheckIcon from "../svg/CheckIcon";

interface TabNavigationProps {
  tabs: string[];
  currentTab: number;
  onTabChange: (index: number) => void;
  completedTabs: number[];
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  tabs,
  currentTab,
  onTabChange,
  completedTabs,
}) => {
  const canNavigateToTab = (index: number) => {
    if (index <= currentTab) return true;
    if (completedTabs.includes(index - 1)) return true;
    return false;
  };

  return (
    // <div className="w-full mb-8">
    <div className="flex items-center justify-between w-full" role="tablist">
      {tabs.map((tab, index) => {
        const isActive = currentTab === index;
        const isCompleted = completedTabs.includes(index);
        const canNavigate = canNavigateToTab(index);

        return (
          <React.Fragment key={index}>
            <button
              key={index}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              disabled={!canNavigate}
              aria-selected={isActive}
              data-completed={isCompleted}
              aria-controls={`tabpanel-${index}`}
              onClick={() => canNavigate && onTabChange(index)}
              className="flex items-center rounded-full border p-2 gap-4 bg-[#F2F2F5] z-10 text-[#00053E] cursor-pointer disabled:cursor-not-allowed aria-selected:bg-[#013B82] data-[completed=true]:bg-[#0095DA] transition-all"
              // className="data-[completed=false]:enabled:bg-gray-200 data-[completed=false]:enabled:text-gray-600 data-[completed=false]:enabled:hover:bg-gray-300"
              // className="w-10 h-10  justify-center transition-all bg-gray-100 text-gray-400 disabled:cursor-not-allowed aria-selected:bg-blue-600 aria-selected:text-white aria-selected:ring-4 aria-selected:ring-blue-100 data-[completed=true]:bg-green-500 data-[completed=true]:text-white data-[completed=false]:enabled:bg-gray-200 data-[completed=false]:enabled:text-gray-600 data-[completed=false]:enabled:hover:bg-gray-300"
            >
              <span
                data-completed={isCompleted && !isActive}
                className="w-8 h-8 text-lg rounded-full bg-white flex justify-center items-center data-[completed=true]:text-[#39BB9D] data-[completed=false]:text-[#013B82]"
              >
                {isCompleted && !isActive ? (
                  <CheckIcon className="stroke-current w-5 h-5" />
                ) : (
                  `0${index + 1}`
                )}
              </span>
              <span
                aria-selected={isActive}
                data-completed={isCompleted}
                className="text-base font-normal text-[#00053E] data-[completed=true]:text-white aria-selected:text-white"
              >
                {tab}
              </span>
            </button>
            {/* <div className="flex flex-col items-center gap-2 flex-1">
                <button
                  onClick={() => canNavigate && onTabChange(index)}
                  disabled={!canNavigate}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all bg-gray-100 text-gray-400 disabled:cursor-not-allowed aria-selected:bg-blue-600 aria-selected:text-white aria-selected:ring-4 aria-selected:ring-blue-100 data-[completed=true]:bg-green-500 data-[completed=true]:text-white data-[completed=false]:enabled:bg-gray-200 data-[completed=false]:enabled:text-gray-600 data-[completed=false]:enabled:hover:bg-gray-300"
                  role="tab"
                  aria-selected={isActive}
                  data-completed={isCompleted}
                  aria-controls={`tabpanel-${index}`}
                  tabIndex={isActive ? 0 : -1}
                >
                  {isCompleted && !isActive ? "✓" : `0${index + 1}`}
                </button>
                <span
                  className="text-xs font-medium text-center max-w-30 text-gray-500 aria-selected:text-blue-600 data-[completed=true]:text-green-600"
                  aria-selected={isActive}
                  data-completed={isCompleted}
                >
                  {tab}
                </span>
              </div> */}
            {index < tabs.length - 1 && (
              <div className="flex-1 h-0.5 bg-gray-200 -mx-1">
                <div
                  className="h-full transition-all bg-gray-200 data-[completed=true]:bg-green-500"
                  data-completed={isCompleted}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
    // </div>
  );
};
