"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

type CourseStatus = "open" | "closed" | "restricted";

interface StatusInfo {
  status: CourseStatus;
  message: string;
  updatedAt: string;
}

export default function CourseStatus() {
  const [status, setStatus] = useState<StatusInfo>({
    status: "open",
    message: "Course is open and playing well. All 18 holes available.",
    updatedAt: new Date().toLocaleDateString("en-GB"),
  });

  useEffect(() => {
    // In production, this would fetch from the club's management system
    // For now, we'll simulate based on time of day and weather
    const hour = new Date().getHours();
    const isDaytime = hour >= 7 && hour <= 19;
    
    if (!isDaytime) {
      setStatus({
        status: "closed",
        message: "Course is currently closed. Opens at 7:00 AM tomorrow.",
        updatedAt: new Date().toLocaleDateString("en-GB"),
      });
    }
  }, []);

  const getStatusConfig = () => {
    switch (status.status) {
      case "open":
        return {
          icon: <CheckCircle className="w-6 h-6" />,
          bgColor: "bg-green-500/20",
          textColor: "text-green-400",
          borderColor: "border-green-500/30",
          label: "Course Open",
        };
      case "closed":
        return {
          icon: <XCircle className="w-6 h-6" />,
          bgColor: "bg-red-500/20",
          textColor: "text-red-400",
          borderColor: "border-red-500/30",
          label: "Course Closed",
        };
      case "restricted":
        return {
          icon: <AlertCircle className="w-6 h-6" />,
          bgColor: "bg-amber-500/20",
          textColor: "text-amber-400",
          borderColor: "border-amber-500/30",
          label: "Restricted Play",
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`inline-flex items-center space-x-3 px-4 py-2 rounded-full border ${config.bgColor} ${config.borderColor}`}>
      <span className={config.textColor}>{config.icon}</span>
      <div>
        <span className={`font-medium ${config.textColor}`}>{config.label}</span>
        <span className="text-white/60 text-sm ml-2">{status.message}</span>
      </div>
    </div>
  );
}
