import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { 
  ArrowLeft, 
  Settings, 
  Edit3, 
  Crown, 
  Calendar,
  MapPin,
  Heart,
  Camera,
  Book,
  Shield,
  Bell,
  Palette,
  Share2,
  Star,
  Gift,
  ChevronRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  // 模拟宠物和用户数据
  const petInfo = {
    name: "小橘",
    avatar: "/api/placeholder/100/100",
    breed: "橘猫",
    gender: "公",
    birthday: "2022-03-15",
    weight: "4.2kg",
    adoptDate: "2022-04-01",
    personality: ["活泼", "粘人", "贪吃"],
    location: "北京市朝阳区"
  };

  const userStats = {
    totalDiaries: 128,
    totalPhotos: 256,
    daysWithPet: 523,
    likesReceived: 1280
  };

  const menuItems = [
    {
      icon: <Edit3 className="h-5 w-5" />,
      title: "编辑宠物信息",
      subtitle: "修改头像、昵称等基本信息",
      action: () => {}
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      title: "纪念日管理",
      subtitle: "设置生日、领养日等重要日期",
      action: () => {}
    },
    {
      icon: <Bell className="h-5 w-5" />,
      title: "提醒设置",
      subtitle: "疫苗、驱虫、体检提醒",
      action: () => {}
    },
    {
      icon: <Palette className="h-5 w-5" />,
      title: "主题设置",
      subtitle: "选择你喜欢的界面主题",
      action: () => {}
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "隐私设置",
      subtitle: "管理分享和隐私选项",
      action: () => {}
    },
    {
      icon: <Share2 className="h-5 w-5" />,
      title: "分享推荐",
      subtitle: "邀请朋友一起记录宠物生活",
      action: () => {}
    }
  ];

  const achievements = [
    { icon: <Book className="h-4 w-4" />, title: "日记达人", desc: "连续记录30天" },
    { icon: <Camera className="h-4 w-4" />, title: "摄影师", desc: "上传100张照片" },
    { icon: <Heart className="h-4 w-4" />, title: "人气王", desc: "获得1000个赞" }
  ];

  const calculateAge = (birthday: string) => {
    const birth = new Date(birthday);
    const today = new Date();
    const age = today.getFullYear() - birth.getFullYear();
    const months = today.getMonth() - birth.getMonth();
    return months < 0 ? `${age - 1}岁${12 + months}个月` : `${age}岁${months}个月`;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 头部 */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="rounded-full"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-semibold">我的</h1>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* 宠物信息卡片 */}
        <Card className="overflow-hidden bg-gradient-soft border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <Avatar className="w-20 h-20 border-4 border-white shadow-card">
                  <AvatarImage src={petInfo.avatar} alt={petInfo.name} />
                  <AvatarFallback className="text-xl font-semibold bg-primary text-primary-foreground">
                    {petInfo.name.slice(0, 1)}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="icon" 
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground shadow-soft"
                >
                  <Camera className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold">{petInfo.name}</h2>
                  <Badge variant="secondary" className="text-xs">
                    {petInfo.gender === "公" ? "♂" : "♀"}
                  </Badge>
                  <Crown className="h-4 w-4 text-amber-500" />
                </div>
                <p className="text-muted-foreground text-sm mb-2">{petInfo.breed}</p>
                <div className="flex flex-wrap gap-2">
                  {petInfo.personality.map((trait) => (
                    <Badge key={trait} variant="outline" className="text-xs">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">年龄:</span>
                  <span className="font-medium">{calculateAge(petInfo.birthday)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">体重:</span>
                  <span className="font-medium">{petInfo.weight}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">领养日:</span>
                  <span className="font-medium">{petInfo.adoptDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">位置:</span>
                  <span className="font-medium">{petInfo.location}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 统计数据 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">我的成就</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{userStats.totalDiaries}</div>
                <div className="text-xs text-muted-foreground">日记</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary-foreground">{userStats.totalPhotos}</div>
                <div className="text-xs text-muted-foreground">照片</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent-foreground">{userStats.daysWithPet}</div>
                <div className="text-xs text-muted-foreground">陪伴天数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{userStats.likesReceived}</div>
                <div className="text-xs text-muted-foreground">获赞</div>
              </div>
            </div>

            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{achievement.title}</h4>
                    <p className="text-xs text-muted-foreground">{achievement.desc}</p>
                  </div>
                  <Star className="h-4 w-4 text-amber-500" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 会员卡片 */}
        <Card className="bg-gradient-hero border-0 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Crown className="h-6 w-6" />
                <div>
                  <h3 className="font-semibold">升级为高级会员</h3>
                  <p className="text-white/80 text-sm">解锁更多精彩功能</p>
                </div>
              </div>
              <Gift className="h-6 w-6 text-white/60" />
            </div>
            <Button variant="secondary" size="sm" className="bg-white text-primary hover:bg-white/90">
              立即升级
            </Button>
          </CardContent>
        </Card>

        {/* 设置菜单 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">设置</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center gap-3 p-4 hover:bg-muted/30 transition-colors border-b border-border/50 last:border-b-0"
              >
                <div className="w-10 h-10 bg-muted/50 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-medium text-sm">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Profile;