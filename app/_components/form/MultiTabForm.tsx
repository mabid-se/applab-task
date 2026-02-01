"use client";

import { markTabCompleted, setCurrentTab } from "@/lib/features/formSlice";
import { formConfig } from "@/lib/formConfig";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import React from "react";
import { FormTab } from "./FormTab";
import { SummaryTab } from "./SummaryTab";
import { TabNavigation } from "./TabNavigation";

export const MultiTabForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentTab = useAppSelector((state) => state.form.currentTab);
  const completedTabs = useAppSelector((state) => state.form.completedTabs);

  const handleNext = () => {
    dispatch(markTabCompleted(currentTab));
    if (currentTab < formConfig.length - 1) {
      dispatch(setCurrentTab(currentTab + 1));
    }
  };

  const handlePrevious = () => {
    if (currentTab > 0) {
      dispatch(setCurrentTab(currentTab - 1));
    }
  };

  const handleTabChange = (index: number) => {
    dispatch(setCurrentTab(index));
  };

  const handleSubmit = () => {
    // Handle form submission
    alert("Form submitted successfully!");
    console.log("Form data submitted");
    // You can add your submission logic here
    // For example, send data to an API endpoint
  };

  const tabTitles = formConfig.map((tab) => tab.title);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col gap-y-8">
          <TabNavigation
            tabs={tabTitles}
            currentTab={currentTab}
            onTabChange={handleTabChange}
            completedTabs={completedTabs}
          />

          {currentTab < formConfig.length - 1 && (
            <FormTab
              tabIndex={currentTab}
              onNext={handleNext}
              onPrevious={handlePrevious}
            />
          )}

          {currentTab === formConfig.length - 1 && (
            <SummaryTab onPrevious={handlePrevious} onSubmit={handleSubmit} />
          )}
        </div>
      </div>
    </div>
  );
};
