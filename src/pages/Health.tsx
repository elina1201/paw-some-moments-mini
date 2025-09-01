import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BottomNavigation } from "@/components/BottomNavigation";
import { 
  ArrowLeft, 
  Calendar, 
  Weight, 
  Syringe, 
  Heart, 
  Pill, 
  AlertCircle,
  Plus,
  Thermometer,
  Activity
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Health = () => {
  const navigate = useNavigate();

  // 模拟健康数据
  const vaccineRecords = [
    {
      id: 1,
      name: "狂犬疫苗",
      date: "2024-01-10",
      nextDue: "2025-01-10",
      status: "completed"
    },
    {
      id: 2,
      name: "三联疫苗",
      date: "2023-12-15",
      nextDue: "2024-12-15",
      status: "due_soon"
    },
    {
      id: 3,
      name: "驱虫",
      date: "2023-11-20",
      nextDue: "2024-02-20",
      status: "overdue"
    }
  ];

  const weightRecords = [
    { date: "2024-01-15", weight: 4.2 },
    { date: "2024-01-01", weight: 4.0 },
    { date: "2023-12-15", weight: 3.8 },
    { date: "2023-12-01", weight: 3.6 },
    { date: "2023-11-15", weight: 3.4 }
  ];

  const medicalRecords = [
    {
      id: 1,
      date: "2024-01-08",
      type: "常规检查",
      doctor: "张医生",
      clinic: "宠爱动物医院",
      notes: "身体状况良好，建议定期驱虫",
      status: "normal"
    },
    {
      id: 2,
      date: "2023-12-20",
      type: "感冒治疗",
      doctor: "李医生",
      clinic: "宠爱动物医院",
      notes: "轻微上呼吸道感染，已开药",
      status: "treated"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "default";
      case "due_soon": return "secondary";
      case "overdue": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed": return "已完成";
      case "due_soon": return "即将到期";
      case "overdue": return "已过期";
      default: return "待处理";
    }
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
            <h1 className="text-xl font-semibold">健康档案</h1>
          </div>
          <Button size="icon" variant="ghost" className="rounded-full">
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* 健康概览卡片 */}
      <div className="p-4">
        <Card className="mb-6 bg-gradient-soft border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">小橘健康状态</h3>
                  <p className="text-muted-foreground">整体状况良好</p>
                </div>
              </div>
              <Badge variant="default" className="bg-primary/10 text-primary border-0">
                健康
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.2</div>
                <div className="text-xs text-muted-foreground">体重(kg)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent-foreground">2</div>
                <div className="text-xs text-muted-foreground">待提醒</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary-foreground">15</div>
                <div className="text-xs text-muted-foreground">天前检查</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 标签页内容 */}
        <Tabs defaultValue="vaccines" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="vaccines">疫苗</TabsTrigger>
            <TabsTrigger value="weight">体重</TabsTrigger>
            <TabsTrigger value="medical">病历</TabsTrigger>
            <TabsTrigger value="reminders">提醒</TabsTrigger>
          </TabsList>

          <TabsContent value="vaccines" className="space-y-4">
            {vaccineRecords.map((record) => (
              <Card key={record.id} className="hover:shadow-card transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Syringe className="h-5 w-5 text-primary" />
                      <h4 className="font-medium">{record.name}</h4>
                    </div>
                    <Badge variant={getStatusColor(record.status)}>
                      {getStatusText(record.status)}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>接种日期:</span>
                      <span>{record.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>下次接种:</span>
                      <span className={record.status === "overdue" ? "text-destructive" : ""}>
                        {record.nextDue}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="weight" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Weight className="h-5 w-5" />
                  体重变化趋势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-40 bg-muted/50 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <Activity className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground text-sm">体重图表</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {weightRecords.map((record, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span className="text-sm text-muted-foreground">{record.date}</span>
                      <span className="font-medium">{record.weight} kg</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="medical" className="space-y-4">
            {medicalRecords.map((record) => (
              <Card key={record.id} className="hover:shadow-card transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Thermometer className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <h4 className="font-medium">{record.type}</h4>
                        <p className="text-sm text-muted-foreground">{record.date}</p>
                      </div>
                    </div>
                    <Badge variant={record.status === "normal" ? "default" : "secondary"}>
                      {record.status === "normal" ? "正常" : "已治疗"}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">医生:</span>
                      <span>{record.doctor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">医院:</span>
                      <span>{record.clinic}</span>
                    </div>
                    <div className="mt-3 p-3 bg-muted/30 rounded-lg">
                      <p className="text-sm">{record.notes}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="reminders" className="space-y-4">
            <Card className="border-l-4 border-l-destructive">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                  <h4 className="font-medium text-destructive">驱虫已过期</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  上次驱虫时间: 2023-11-20，建议尽快安排
                </p>
                <Button size="sm" variant="destructive">
                  立即预约
                </Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-accent">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="h-5 w-5 text-accent-foreground" />
                  <h4 className="font-medium">三联疫苗即将到期</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  下次接种时间: 2024-12-15，还有 11 个月
                </p>
                <Button size="sm" variant="secondary">
                  设置提醒
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Pill className="h-5 w-5 text-primary" />
                  <h4 className="font-medium">定期体检</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  建议每6个月进行一次常规体检
                </p>
                <Button size="sm">
                  预约体检
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Health;