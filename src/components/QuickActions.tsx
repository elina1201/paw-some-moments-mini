import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, BookOpen, Activity, Image, Users } from "lucide-react";

interface QuickActionProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

const QuickActionCard = ({ icon, title, subtitle, onClick, variant = "secondary" }: QuickActionProps) => {
  return (
    <Card 
      className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-elevated ${
        variant === "primary" ? "bg-gradient-hero text-white border-0" : "bg-card shadow-card border-border/50"
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4 text-center">
        <div className={`mb-3 ${variant === "primary" ? "text-white" : "text-primary"}`}>
          {icon}
        </div>
        <h4 className={`font-semibold mb-1 ${variant === "primary" ? "text-white" : "text-foreground"}`}>
          {title}
        </h4>
        <p className={`text-sm ${variant === "primary" ? "text-white/80" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      </CardContent>
    </Card>
  );
};

export const QuickActions = () => {
  const handleAction = (action: string) => {
    console.log(`执行操作: ${action}`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground mb-4">今日打卡</h2>
      
      {/* 主要操作 - 记录日记 */}
      <QuickActionCard
        icon={<Camera className="h-8 w-8 mx-auto" />}
        title="记录今天"
        subtitle="拍照记录美好瞬间"
        onClick={() => handleAction("record")}
        variant="primary"
      />
      
      {/* 次要操作 */}
      <div className="grid grid-cols-2 gap-3">
        <QuickActionCard
          icon={<Activity className="h-6 w-6 mx-auto" />}
          title="健康档案"
          subtitle="查看健康状态"
          onClick={() => handleAction("health")}
        />
        
        <QuickActionCard
          icon={<Image className="h-6 w-6 mx-auto" />}
          title="相册"
          subtitle="浏览所有照片"
          onClick={() => handleAction("album")}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <QuickActionCard
          icon={<BookOpen className="h-6 w-6 mx-auto" />}
          title="成长记录"
          subtitle="查看时间轴"
          onClick={() => handleAction("timeline")}
        />
        
        <QuickActionCard
          icon={<Users className="h-6 w-6 mx-auto" />}
          title="社区"
          subtitle="分享交流"
          onClick={() => handleAction("community")}
        />
      </div>
    </div>
  );
};