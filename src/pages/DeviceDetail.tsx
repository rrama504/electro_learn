import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "@/components/CodeBlock";
import ModelViewer from "@/components/ModelViewer";
import { ArrowLeft, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import esp32Board from "@/assets/esp32-board.jpg";

interface Hotspot {
  id: string;
  name: string;
  description: string;
  position: string;
  normal: string;
}

interface DeviceData {
  name: string;
  description: string;
  image: string;
  pinoutImage: string;
  specifications: Record<string, string>;
  components: Array<{
    name: string;
    function: string;
    datasheetLink: string;
  }>;
  exampleCode: string;
  features: string[];
  useCases: string[];
  modelPath?: string;
  hotspots?: Hotspot[];
}

const DeviceDetail = () => {
  const { deviceId } = useParams();
  const [deviceData, setDeviceData] = useState<DeviceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [componentsOpen, setComponentsOpen] = useState(true);
  const [pinoutOpen, setPinoutOpen] = useState(true);
  const [codeOpen, setCodeOpen] = useState(true);

  useEffect(() => {
    const fetchDeviceData = async () => {
      try {
        const response = await fetch(`/data/${deviceId}.json`);
        const data = await response.json();
        setDeviceData(data);
      } catch (error) {
        console.error("Error loading device data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeviceData();
  }, [deviceId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading device data...</p>
        </div>
      </div>
    );
  }

  if (!deviceData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Device Not Found</h2>
          <Link to="/gallery">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Gallery
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Back Button */}
        <Link to="/gallery">
          <Button variant="ghost" className="mb-8 hover:bg-primary/10 hover:text-primary transition-all duration-300 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Gallery
          </Button>
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="inline-block px-4 py-2 mb-4 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <span className="text-sm font-semibold text-primary">Device Details</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-foreground">
            <span className="text-gradient">{deviceData.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">{deviceData.description}</p>
        </div>

        {/* Main Image */}
        <Card className="overflow-hidden mb-10 rounded-2xl border border-border/50 shadow-xl">
          <img src={esp32Board} alt={deviceData.name} className="w-full h-auto object-cover max-h-96" />
        </Card>

        {/* 3D Model Viewer */}
        {deviceData.modelPath && deviceData.hotspots && (
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-foreground flex items-center gap-3">
              <span className="text-gradient">Interactive 3D Model</span>
            </h2>
            <ModelViewer
              modelPath={deviceData.modelPath}
              hotspots={deviceData.hotspots}
              alt={`${deviceData.name} 3D Model`}
            />
          </div>
        )}

        {/* Specifications */}
        <Card className="p-8 mb-10 rounded-2xl border border-border/50 shadow-lg bg-gradient-to-br from-card to-card/50">
          <h2 className="text-3xl font-extrabold mb-6 text-foreground flex items-center gap-3">
            <span className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></span>
            Technical Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(deviceData.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-3 px-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-border/30 last:border-0 transition-all duration-300 group">
                <span className="font-semibold text-foreground capitalize group-hover:text-primary transition-colors">
                  {key.replace(/([A-Z])/g, " $1").trim()}:
                </span>
                <span className="text-muted-foreground font-medium">{value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Features & Use Cases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <Card className="p-8 rounded-2xl border border-border/50 shadow-lg bg-gradient-to-br from-card to-card/50">
            <h2 className="text-3xl font-extrabold mb-6 text-foreground flex items-center gap-3">
              <span className="w-1 h-8 bg-gradient-to-b from-primary to-primary/50 rounded-full"></span>
              Key Features
            </h2>
            <ul className="space-y-3">
              {deviceData.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors">
                  <span className="text-primary text-xl font-bold mt-0.5">✓</span>
                  <span className="text-muted-foreground leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-8 rounded-2xl border border-border/50 shadow-lg bg-gradient-to-br from-card to-card/50">
            <h2 className="text-3xl font-extrabold mb-6 text-foreground flex items-center gap-3">
              <span className="w-1 h-8 bg-gradient-to-b from-accent to-accent/50 rounded-full"></span>
              Common Use Cases
            </h2>
            <ul className="space-y-3">
              {deviceData.useCases.map((useCase, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors">
                  <span className="text-accent text-xl font-bold mt-0.5">→</span>
                  <span className="text-muted-foreground leading-relaxed">{useCase}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Pinout Diagram */}
        <Card className="overflow-hidden mb-10 rounded-2xl border border-border/50 shadow-lg">
          <button
            onClick={() => setPinoutOpen(!pinoutOpen)}
            className="w-full p-6 flex items-center justify-between hover:bg-primary/5 transition-all duration-300 rounded-t-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Pinout Diagram</h2>
            {pinoutOpen ? (
              <ChevronUp className="w-6 h-6 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-6 h-6 text-muted-foreground" />
            )}
          </button>
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              pinoutOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="p-6 pt-0">
              <div className="bg-secondary/30 rounded-lg overflow-hidden">
                <img
                  src={deviceData.pinoutImage}
                  alt={`${deviceData.name} Pinout`}
                  className="w-full h-auto"
                  onError={(e) => {
                    // Fallback if image doesn't exist
                    e.currentTarget.src = "/placeholder.svg";
                  }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Components Table */}
        <Card className="overflow-hidden mb-10 rounded-2xl border border-border/50 shadow-lg">
          <button
            onClick={() => setComponentsOpen(!componentsOpen)}
            className="w-full p-6 flex items-center justify-between hover:bg-primary/5 transition-all duration-300 rounded-t-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Components & Parts</h2>
            {componentsOpen ? (
              <ChevronUp className="w-6 h-6 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-6 h-6 text-muted-foreground" />
            )}
          </button>
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              componentsOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="p-6 pt-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Component Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Function</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Datasheet</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deviceData.components.map((component, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/50 last:border-0 hover:bg-secondary/30 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span className="font-medium text-foreground">{component.name}</span>
                        </td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">
                          {component.function}
                        </td>
                        <td className="py-4 px-4">
                          {component.datasheetLink !== "#" ? (
                            <a
                              href={component.datasheetLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline flex items-center gap-1 text-sm"
                            >
                              View
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-muted-foreground text-sm">N/A</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Card>

        {/* Example Code */}
        <Card className="overflow-hidden mb-10 rounded-2xl border border-border/50 shadow-lg">
          <button
            onClick={() => setCodeOpen(!codeOpen)}
            className="w-full p-6 flex items-center justify-between hover:bg-primary/5 transition-all duration-300 rounded-t-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Example Code</h2>
            {codeOpen ? (
              <ChevronUp className="w-6 h-6 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-6 h-6 text-muted-foreground" />
            )}
          </button>
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              codeOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="p-6 pt-0">
              <p className="text-muted-foreground mb-4">
                Get started with this simple LED blink example for the ESP32:
              </p>
              <CodeBlock code={deviceData.exampleCode} language="cpp" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DeviceDetail;
