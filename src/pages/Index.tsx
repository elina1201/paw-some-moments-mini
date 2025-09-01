import { PetCard } from "@/components/PetCard";
import { QuickActions } from "@/components/QuickActions";
import { RecentActivities } from "@/components/RecentActivities";
import { BottomNavigation } from "@/components/BottomNavigation";
import heroImage from "@/assets/pet-hero.jpg";

const Index = () => {
  // 模拟宠物数据
  const petData = {
    name: "小橘",
    age: "2岁",
    breed: "橘猫",
    daysWithYou: 523,
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 头部背景 */}
      <div 
        className="relative h-48 bg-gradient-hero bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(251, 146, 60, 0.8), rgba(251, 146, 60, 0.6)), url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/10" />
        
        {/* 标题区域 */}
        <div className="relative z-10 pt-12 px-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">宠物日记</h1>
            <p className="text-white/90">记录每一个美好瞬间</p>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="relative -mt-12 z-20 px-6 space-y-6">
        {/* 宠物卡片 */}
        <PetCard {...petData} />
        
        {/* 快捷操作 */}
        <QuickActions />
        
        {/* 最近动态 */}
        <RecentActivities />
      </div>
      
      {/* 底部导航 */}
      <BottomNavigation />
    </div>
  );
};

export default Index;