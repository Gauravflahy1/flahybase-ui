"use client";
import React from "react";
import UserDashboard from "./user-dashboard";

export default function Dashboard() {
  return (
    <div className="m-3 p-5 bg-white rounded-lg min-h-[calc(100vh-100px)]">
      <UserDashboard />
    </div>
  );
}
