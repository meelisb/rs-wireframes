"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="text-center flex flex-col gap-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your Blank App</h1>
        <p className="text-xl text-gray-600">
          Start building your amazing project here!
        </p>
        <Link to="/members" className="p-2 border inline-block self-center">
          Go to UXP Members Page
        </Link>
        <Link to="/security-servers" className="p-2 border inline-block self-center">
          Go to Security Servers Page
        </Link>
        <Link to="/management-requests" className="p-2 border inline-block self-center">
          Go to Management Requests Page
        </Link>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;