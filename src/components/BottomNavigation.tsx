import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Home, Plus, Image, Activity, User } from "lucide-react";

interface NavItem {
  id: string;
  path: string;
  icon: React.ReactNode;
  label: string;
  isCenter?: boolean;
}

const navItems: NavItem[] = [
  { id: "home", path: "/", icon: <Home className="h-5 w-5" />, label: "首页" },
  { id: "album", path: "/album", icon: <Image className="h-5 w-5" />, label: "相册" },
  { id: "add", path: "/", icon: <Plus className="h-6 w-6" />, label: "记录", isCenter: true },
  { id: "health", path: "/health", icon: <Activity className="h-5 w-5" />, label: "健康" },
  { id: "profile", path: "/profile", icon: <User className="h-5 w-5" />, label: "我的" },
];

export const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const getActiveTab = () => {
    const path = location.pathname;
    const activeItem = navItems.find(item => item.path === path);
    return activeItem?.id || "home";
  };

  const handleNavigation = (item: NavItem) => {
    if (item.isCenter) {
      // 处理记录按钮的特殊逻辑
      console.log("打开记录功能");
      return;
    }
    navigate(item.path);
  };

  return (
    <Card className="fixed bottom-0 left-0 right-0 border-t border-border/50 bg-card/95 backdrop-blur-sm shadow-elevated rounded-none">
      <div className="flex items-center justify-around py-2 px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item)}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-300 ${
              item.isCenter
                ? "bg-gradient-hero text-white shadow-soft scale-110 -mt-2"
                : getActiveTab() === item.id
                ? "text-primary bg-primary/10"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className={`mb-1 ${item.isCenter ? "animate-float" : ""}`}>
              {item.icon}
            </div>
            <span className={`text-xs font-medium ${item.isCenter ? "text-white" : ""}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
};