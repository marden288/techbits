export const PRODUCTS = [
  {
    id: 1, name: "Arduino Uno R3", category: "Arduino Boards",
    price: 450, stock: 85, rating: 4.8, reviews: 124, emoji: "🔵", sku: "ARD-UNO-R3",
    desc: "The classic Arduino Uno R3 microcontroller board based on ATmega328P. Perfect for beginners and professionals. Features 14 digital I/O pins, 6 analog inputs, USB connectivity, and ICSP header.",
    specs: ["ATmega328P MCU", "16 MHz clock", "32KB Flash", "14 digital I/O", "6 analog inputs", "USB-B connector"]
  },
  {
    id: 2, name: "Arduino Nano Every", category: "Arduino Boards",
    price: 380, stock: 62, rating: 4.7, reviews: 89, emoji: "🟢", sku: "ARD-NANO-EV",
    desc: "Compact Arduino Nano Every with ATMega4809 processor. Tiny form factor with powerful features, ideal for space-constrained projects.",
    specs: ["ATmega4809 MCU", "20 MHz clock", "48KB Flash", "22 digital I/O", "8 analog inputs", "Mini USB"]
  },
  {
    id: 3, name: "Arduino Mega 2560", category: "Arduino Boards",
    price: 720, stock: 41, rating: 4.9, reviews: 201, emoji: "⚡", sku: "ARD-MEGA-256",
    desc: "The Arduino Mega 2560 is a microcontroller board based on the ATmega2560. It has 54 digital I/O pins, 16 analog inputs, 4 UARTs.",
    specs: ["ATmega2560 MCU", "16 MHz clock", "256KB Flash", "54 digital I/O", "16 analog inputs", "USB-B connector"]
  },
  {
    id: 4, name: "Arduino Nano 33 IoT", category: "Arduino Boards",
    price: 650, stock: 28, rating: 4.6, reviews: 67, emoji: "📡", sku: "ARD-NANO-IOT",
    desc: "Arduino Nano 33 IoT combines the classic Nano form factor with built-in WiFi and Bluetooth via the u-blox NINA-W102 module.",
    specs: ["SAMD21 Cortex-M0+", "48 MHz", "256KB Flash", "Built-in WiFi", "Built-in Bluetooth", "Crypto chip"]
  },
  {
    id: 5, name: "HC-SR04 Ultrasonic Sensor", category: "Sensors",
    price: 85, stock: 150, rating: 4.5, reviews: 312, emoji: "📻", sku: "SEN-ULTRA-04",
    desc: "HC-SR04 Ultrasonic Distance Sensor. Measures distance from 2cm to 400cm with 3mm accuracy.",
    specs: ["Range: 2-400cm", "Accuracy: 3mm", "Voltage: 5V DC", "Trigger: 10µs pulse", "Frequency: 40 kHz", "Two-pin interface"]
  },
  {
    id: 6, name: "PIR Motion Sensor", category: "Sensors",
    price: 95, stock: 120, rating: 4.4, reviews: 185, emoji: "👁️", sku: "SEN-PIR-001",
    desc: "Passive Infrared Motion Sensor module for detecting movement. Adjustable sensitivity and delay time.",
    specs: ["Detection angle: 110°", "Range: up to 7m", "Voltage: 5-20V", "Adjustable delay", "Adjustable sensitivity", "Relay output"]
  },
  {
    id: 7, name: "MQ-2 Gas Sensor", category: "Sensors",
    price: 120, stock: 75, rating: 4.3, reviews: 98, emoji: "💨", sku: "SEN-GAS-MQ2",
    desc: "MQ-2 Smoke and Combustible Gas sensor detects LPG, propane, hydrogen, smoke, and other combustible gases.",
    specs: ["Gas types: LPG/Smoke/H2", "Supply voltage: 5V", "Heater voltage: 5V", "Analog output", "Digital output", "Fast response time"]
  },
  {
    id: 8, name: "DHT22 Temp & Humidity", category: "Sensors",
    price: 150, stock: 95, rating: 4.7, reviews: 234, emoji: "🌡️", sku: "SEN-DHT22",
    desc: "DHT22 digital temperature and humidity sensor with higher precision than DHT11. Single-wire digital interface.",
    specs: ["Temp range: -40 to 80°C", "Humidity: 0-100% RH", "Accuracy: ±0.5°C", "Single-wire protocol", "Supply: 3.3-6V", "Low power consumption"]
  },
  {
    id: 9, name: "Relay Module 4-Channel", category: "Modules",
    price: 220, stock: 68, rating: 4.6, reviews: 156, emoji: "🔌", sku: "MOD-RELAY-4CH",
    desc: "4-channel relay module for controlling high-voltage AC and DC loads with your Arduino or microcontroller.",
    specs: ["4 channels", "Trigger: 5V", "Contact: 10A 250VAC", "Optocoupler isolation", "LED indicators", "Screw terminals"]
  },
  {
    id: 10, name: "SIM800L GSM Module", category: "Modules",
    price: 480, stock: 35, rating: 4.2, reviews: 78, emoji: "📱", sku: "MOD-GSM-800L",
    desc: "SIM800L GSM/GPRS module for SMS, voice calls, and data connectivity. Small form factor with antenna included.",
    specs: ["Quad-band GSM", "GPRS class 10", "SMS/Voice/Data", "SIM card slot", "UART interface", "3.4-4.4V supply"]
  },
  {
    id: 11, name: "HC-05 Bluetooth Module", category: "Modules",
    price: 195, stock: 88, rating: 4.5, reviews: 203, emoji: "🔷", sku: "MOD-BT-HC05",
    desc: "HC-05 Bluetooth Serial Module for wireless communication up to 10 meters. Easy AT command configuration.",
    specs: ["Bluetooth 2.0", "Range: ~10m", "UART interface", "AT command set", "Master/Slave mode", "3.3V logic"]
  },
  {
    id: 12, name: "ESP8266 WiFi Module", category: "Modules",
    price: 165, stock: 110, rating: 4.8, reviews: 389, emoji: "📶", sku: "MOD-WIFI-8266",
    desc: "ESP8266 ESP-01 WiFi module for adding internet connectivity to any microcontroller project.",
    specs: ["IEEE 802.11 b/g/n", "2.4 GHz", "TCP/UDP support", "AT command set", "Standalone capable", "3.3V supply"]
  },
  {
    id: 13, name: "I2C 16x2 LCD Display", category: "LCD Displays",
    price: 280, stock: 54, rating: 4.6, reviews: 142, emoji: "🖥️", sku: "LCD-I2C-16X2",
    desc: "16x2 character LCD with I2C backpack adapter. Only 2 wires needed (SDA/SCL). Blue backlight with adjustable contrast.",
    specs: ["16 columns x 2 rows", "I2C interface", "Blue backlight", "Adjustable contrast", "5V supply", "Custom characters"]
  },
  {
    id: 14, name: "OLED 0.96\" Display", category: "LCD Displays",
    price: 320, stock: 72, rating: 4.9, reviews: 267, emoji: "⬛", sku: "LCD-OLED-096",
    desc: "0.96 inch OLED monochrome display module. 128x64 pixels, I2C interface, ultra-sharp contrast, no backlight needed.",
    specs: ["128x64 pixels", "I2C interface", "Self-luminous", "No backlight", "3.3-5V supply", "Wide viewing angle"]
  },
  {
    id: 15, name: "TFT 2.4\" Touchscreen", category: "LCD Displays",
    price: 580, stock: 29, rating: 4.4, reviews: 93, emoji: "📲", sku: "LCD-TFT-24",
    desc: "2.4 inch TFT color touchscreen display module with ILI9341 driver and XPT2046 touch controller.",
    specs: ["240x320 pixels", "16-bit color", "SPI interface", "Resistive touch", "SD card slot", "ILI9341 driver"]
  },
  {
    id: 16, name: "Arduino Starter Kit", category: "Kits & Bundles",
    price: 1850, stock: 22, rating: 4.9, reviews: 445, emoji: "📦", sku: "KIT-STARTER-01",
    desc: "Complete Arduino Starter Kit with Arduino Uno R3, breadboard, jumper wires, 30+ components, and project booklet.",
    specs: ["Arduino Uno R3", "400-point breadboard", "65 jumper wires", "30+ components", "15 project book", "Resistors/LEDs/etc"]
  },
  {
    id: 17, name: "Sensor Pack (10-in-1)", category: "Kits & Bundles",
    price: 950, stock: 38, rating: 4.7, reviews: 178, emoji: "🎁", sku: "KIT-SENSOR-10",
    desc: "10-in-1 sensor pack including ultrasonic, PIR, temperature, humidity, gas, light, sound, touch, magnetic, and tilt sensors.",
    specs: ["10 different sensors", "Pre-soldered headers", "Individual bags", "Datasheet included", "Compatible with 5V", "Breadboard friendly"]
  },
  {
    id: 18, name: "Jumper Wire Kit 120pcs", category: "Accessories",
    price: 75, stock: 200, rating: 4.5, reviews: 512, emoji: "🔗", sku: "ACC-JUMP-120",
    desc: "120-piece jumper wire kit with male-male, male-female, and female-female wires in multiple colors and lengths.",
    specs: ["120 pieces total", "M-M, M-F, F-F types", "Lengths: 10-20cm", "Color coded", "Flexible PVC", "Breadboard compatible"]
  },
];

export const CATEGORIES = ["All", "Arduino Boards", "Sensors", "Modules", "LCD Displays", "Kits & Bundles", "Accessories"];

export const INITIAL_ORDERS = [
  {
    id: "ORD-2024-001", customer: "Juan dela Cruz", email: "juan@email.com",
    items: [{ ...PRODUCTS[0], qty: 2 }, { ...PRODUCTS[4], qty: 3 }],
    total: 1155, status: "Delivered", date: "2024-12-01",
    address: "123 Rizal St, Baliuag, Bulacan", payment: "GCash"
  },
  {
    id: "ORD-2024-002", customer: "Maria Santos", email: "maria@email.com",
    items: [{ ...PRODUCTS[12], qty: 1 }, { ...PRODUCTS[13], qty: 2 }],
    total: 920, status: "Shipped", date: "2024-12-10",
    address: "456 Mabini Ave, Malolos, Bulacan", payment: "Cash on Delivery"
  },
  {
    id: "ORD-2024-003", customer: "Pedro Reyes", email: "pedro@email.com",
    items: [{ ...PRODUCTS[15], qty: 1 }],
    total: 1850, status: "Pending", date: "2024-12-15",
    address: "789 Bonifacio Blvd, Balagtas, Bulacan", payment: "Bank Transfer"
  },
  {
    id: "ORD-2024-004", customer: "Ana Lim", email: "ana@email.com",
    items: [{ ...PRODUCTS[10], qty: 2 }, { ...PRODUCTS[11], qty: 1 }],
    total: 555, status: "Processing", date: "2024-12-18",
    address: "321 Luna St, San Jose del Monte, Bulacan", payment: "GCash"
  },
];

export const INITIAL_REVIEWS = {
  1: [
    { user: "Juan D.", rating: 5, comment: "Perfect for my first Arduino project! Build quality is excellent.", date: "2024-11-15" },
    { user: "Maria S.", rating: 5, comment: "Genuinely good board, responsive and reliable. Highly recommend!", date: "2024-11-20" }
  ],
  4: [
    { user: "Tech Enthusiast", rating: 4, comment: "Great IoT board, WiFi setup was straightforward.", date: "2024-12-01" }
  ],
};