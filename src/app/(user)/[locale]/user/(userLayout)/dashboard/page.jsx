"use client";
import React from "react";
import UserDashboard from "./user-dashboard";

export default function Dashboard() {
  return (
    <div className="m-3 lg:p-5 p-3 bg-white rounded-lg min-h-[calc(100vh-100px)] admin-section-bg">
      <UserDashboard />
    </div>
  );
}
