import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, PawPrint } from "lucide-react";

interface PetCardProps {
  name: string;
  age: string;
  breed: string;
  avatar?: string;
  daysWithYou: number;
}

export const PetCard = ({ name, age, breed, avatar, daysWithYou }: PetCardProps) => {
  return (
    <Card className="bg-gradient-warm border-0 shadow-card hover:shadow-elevated transition-all duration-300 hover:scale-105">
      <CardContent className="p-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16 border-4 border-white shadow-soft">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
              <PawPrint className="h-8 w-8" />
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-bold text-white">{name}</h3>
              <Heart className="h-5 w-5 text-red-200 animate-bounce-soft" />
            </div>
            <p className="text-white/90 font-medium">{age} • {breed}</p>
            <Badge variant="secondary" className="mt-2 bg-white/20 text-white border-0">
              陪伴第 {daysWithYou} 天
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};