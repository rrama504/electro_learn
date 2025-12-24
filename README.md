# ElectroLearn Hub

An interactive educational platform for learning electronics and microcontroller development with 3D model visualization, detailed pinout diagrams, and comprehensive documentation.

## 🚀 Features

- **Interactive 3D Models**: Explore development boards in 3D with clickable hotspots
- **Keyboard Navigation**: Press number keys (1-9) or arrow keys to navigate pins
- **Detailed Pinouts**: Complete pin information with functions and usage
- **Code Examples**: Ready-to-use code snippets for common tasks
- **Component Documentation**: Detailed specs and datasheet links
- **Modern UI**: Beautiful, responsive design with smooth animations

## 🛠️ Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Google Model Viewer** - 3D model rendering
- **React Router** - Navigation

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/rrama504/electro_learn.git

# Navigate to project directory
cd electro_learn

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎮 Usage

### Keyboard Controls
- **1-9**: Jump to specific pin/component
- **Arrow Keys**: Navigate between pins
- **ESC**: Clear selection
- **Click**: Select pin to view details

### Adding New Devices
1. Create a JSON file in `public/data/` (e.g., `arduino.json`)
2. Add device information following the ESP32 example
3. Add 3D model to `public/data/models/`
4. Update `DeviceGallery.tsx` to include the new device

## 📁 Project Structure

```
electro_learn/
├── public/
│   ├── data/
│   │   ├── esp32.json          # Device data
│   │   └── models/
│   │       └── ESP32C6.glb     # 3D models
│   └── images/                  # Pinout diagrams
├── src/
│   ├── components/
│   │   ├── ModelViewer.tsx     # 3D model viewer
│   │   ├── DeviceCard.tsx      # Device cards
│   │   └── ui/                  # shadcn components
│   └── pages/
│       ├── Home.tsx
│       ├── DeviceGallery.tsx
│       └── DeviceDetail.tsx
└── package.json
```

## 🎯 Current Devices

- **ESP32 Development Board** - Full documentation with 3D model and interactive hotspots

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new development boards
- Improve documentation
- Enhance UI/UX
- Add new features

## 📝 License

This project is open source and available for educational purposes.

## 🔗 Links

- **GitHub**: https://github.com/rrama504/electro_learn
- **Live Demo**: (Add your deployment URL here)

---

Made with ❤️ for electronics enthusiasts
