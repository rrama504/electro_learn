import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface DeviceCardProps {
  name: string;
  description: string;
  image: string;
  deviceId: string;
}

const DeviceCard = ({ name, description, image, deviceId }: DeviceCardProps) => {
  return (
    <Card className="group overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-card">
      <div className="aspect-video overflow-hidden bg-gradient-to-br from-secondary to-secondary/50 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent z-10"></div>
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6 bg-card">
        <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">{name}</h3>
        <p className="text-muted-foreground mb-6 line-clamp-2 leading-relaxed">{description}</p>
        <Link to={`/device/${deviceId}`}>
          <Button variant="default" className="w-full group/btn bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300">
            Learn More
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default DeviceCard;
