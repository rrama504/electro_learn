import DeviceCard from "@/components/DeviceCard";
import esp32Board from "@/assets/esp32-board.jpg";

const DeviceGallery = () => {
  const devices = [
    {
      id: "esp32",
      name: "ESP32 Development Board",
      description:
        "A powerful, low-cost microcontroller with integrated Wi-Fi and Bluetooth capabilities, perfect for IoT projects.",
      image: esp32Board,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-16 md:py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 mb-6 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <span className="text-sm font-semibold text-primary">Device Collection</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-foreground">
            Device <span className="text-gradient">Gallery</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore our collection of development boards and microcontrollers with detailed documentation.
          </p>
        </div>

        {/* Device Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {devices.map((device) => (
            <DeviceCard
              key={device.id}
              name={device.name}
              description={device.description}
              image={device.image}
              deviceId={device.id}
            />
          ))}
        </div>

        {/* Coming Soon Message */}
        <div className="mt-16 text-center p-10 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-primary/20 shadow-lg">
          <h3 className="text-3xl font-bold mb-4 text-foreground">More Devices Coming Soon</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're constantly adding new development boards and microcontrollers to our gallery. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeviceGallery;
