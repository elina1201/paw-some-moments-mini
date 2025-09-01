import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BottomNavigation } from "@/components/BottomNavigation";
import { ArrowLeft, Filter, Grid3X3, Calendar, Heart, Share2, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Album = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  // 模拟相册数据
  const photos = [
    {
      id: 1,
      url: "/api/placeholder/200/200",
      date: "2024-01-15",
      tags: ["睡觉", "可爱"],
      likes: 12,
      description: "小橘今天睡得好香"
    },
    {
      id: 2,
      url: "/api/placeholder/200/200",
      date: "2024-01-14",
      tags: ["玩耍", "活泼"],
      likes: 8,
      description: "和新玩具玩得很开心"
    },
    {
      id: 3,
      url: "/api/placeholder/200/200",
      date: "2024-01-13",
      tags: ["洗澡", "干净"],
      likes: 15,
      description: "洗澡后毛茸茸的"
    },
    {
      id: 4,
      url: "/api/placeholder/200/200",
      date: "2024-01-12",
      tags: ["吃饭", "美食"],
      likes: 6,
      description: "今天的小鱼干真香"
    },
    {
      id: 5,
      url: "/api/placeholder/200/200",
      date: "2024-01-11",
      tags: ["散步", "户外"],
      likes: 20,
      description: "公园里的阳光很温暖"
    },
    {
      id: 6,
      url: "/api/placeholder/200/200",
      date: "2024-01-10",
      tags: ["睡觉", "萌"],
      likes: 25,
      description: "窝在毯子里的小天使"
    }
  ];

  const tags = ["全部", "睡觉", "玩耍", "洗澡", "吃饭", "散步"];

  const filteredPhotos = activeFilter === "全部" 
    ? photos 
    : photos.filter(photo => photo.tags.includes(activeFilter));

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
            <h1 className="text-xl font-semibold">小橘的相册</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              className="rounded-full"
            >
              <Grid3X3 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Filter className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* 标签过滤器 */}
        <div className="px-4 pb-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant={activeFilter === tag ? "default" : "secondary"}
                className="whitespace-nowrap cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setActiveFilter(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* 相册内容 */}
      <div className="p-4">
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="photos">照片</TabsTrigger>
            <TabsTrigger value="timeline">时间轴</TabsTrigger>
            <TabsTrigger value="memories">回忆</TabsTrigger>
          </TabsList>

          <TabsContent value="photos">
            <div className={viewMode === "grid" 
              ? "grid grid-cols-2 gap-4" 
              : "space-y-4"
            }>
              {filteredPhotos.map((photo) => (
                <Card 
                  key={photo.id} 
                  className="overflow-hidden hover:shadow-elevated transition-all duration-300 group cursor-pointer"
                >
                  <div className="relative">
                    <img
                      src={photo.url}
                      alt={photo.description}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="flex justify-between items-end">
                          <div className="text-white text-sm">
                            <div className="flex items-center gap-1 mb-1">
                              <Heart className="h-3 w-3" />
                              <span>{photo.likes}</span>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button size="icon" variant="ghost" className="h-7 w-7 text-white hover:bg-white/20">
                              <Share2 className="h-3 w-3" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-7 w-7 text-white hover:bg-white/20">
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {viewMode === "list" && (
                    <CardContent className="p-3">
                      <p className="text-sm text-foreground mb-2">{photo.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1">
                          {photo.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{photo.date}</span>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="timeline">
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">本月回顾</h3>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {photos.slice(0, 4).map((photo) => (
                    <img
                      key={photo.id}
                      src={photo.url}
                      alt={photo.description}
                      className="w-full h-20 object-cover rounded-lg"
                    />
                  ))}
                </div>
                <div className="mt-4 p-4 bg-gradient-warm rounded-lg">
                  <p className="text-white font-medium">1月小橘成长记录</p>
                  <p className="text-white/90 text-sm">共记录了 {photos.length} 个美好瞬间</p>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="memories">
            <Card className="p-6 text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto flex items-center justify-center mb-3">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">美好回忆制作中</h3>
                <p className="text-muted-foreground text-sm">
                  我们正在为你制作专属的成长视频和纪念相册
                </p>
              </div>
              <Button className="bg-gradient-hero text-white border-0">
                开始制作回忆相册
              </Button>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Album;