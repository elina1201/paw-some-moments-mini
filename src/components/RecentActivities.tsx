import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Camera, Pill, Scale } from "lucide-react";

interface Activity {
  id: string;
  type: "photo" | "health" | "weight" | "medicine" | "diary";
  title: string;
  description: string;
  time: string;
  image?: string;
  tags?: string[];
}

const getActivityIcon = (type: Activity["type"]) => {
  switch (type) {
    case "photo":
      return <Camera className="h-4 w-4" />;
    case "health":
      return <Heart className="h-4 w-4" />;
    case "weight":
      return <Scale className="h-4 w-4" />;
    case "medicine":
      return <Pill className="h-4 w-4" />;
    default:
      return <MessageCircle className="h-4 w-4" />;
  }
};

const getActivityColor = (type: Activity["type"]) => {
  switch (type) {
    case "photo":
      return "bg-primary/10 text-primary";
    case "health":
      return "bg-red-100 text-red-600";
    case "weight":
      return "bg-blue-100 text-blue-600";
    case "medicine":
      return "bg-green-100 text-green-600";
    default:
      return "bg-secondary text-secondary-foreground";
  }
};

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "photo",
    title: "今天的萌照",
    description: "小橘在阳台晒太阳，表情超级满足~",
    time: "2小时前",
    tags: ["日常", "可爱"],
  },
  {
    id: "2",
    type: "health",
    title: "疫苗接种",
    description: "完成了年度疫苗接种，小家伙表现很棒！",
    time: "1天前",
    tags: ["健康", "疫苗"],
  },
  {
    id: "3",
    type: "weight",
    title: "体重记录",
    description: "体重增加到4.2kg，健康成长中",
    time: "3天前",
    tags: ["健康", "成长"],
  },
];

export const RecentActivities = () => {
  return (
    <Card className="shadow-card border-border/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          <span>最近动态</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {mockActivities.map((activity) => (
          <div key={activity.id} className="flex space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-medium text-foreground">{activity.title}</h4>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
              
              {activity.tags && (
                <div className="flex space-x-1">
                  {activity.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        <button className="w-full text-sm text-primary hover:text-primary-dark font-medium py-2 text-center transition-colors">
          查看全部动态 →
        </button>
      </CardContent>
    </Card>
  );
};