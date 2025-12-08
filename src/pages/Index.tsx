"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
// Removed Link import as it's no longer needed for navigation from this page

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="text-center flex flex-col gap-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your Blank App</h1>
        <p className="text-xl text-gray-600">
          This page will redirect to the Members page.
        </p>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;