<div align="center">

<br />

# `para`[`llel`](https://github.com/akshaanxh)

### **strangers. zero profiles. one parallel room.**

*An instant, ephemeral 1:1 chat & multiplayer mini-game arcade built with React, Spring Boot, Netty-SocketIO, and Redis.*

<p>
  <img src="https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java 17" />
  <img src="https://img.shields.io/badge/Spring_Boot-3.2.5-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" alt="Spring Boot 3" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Socket.IO-Netty-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/Redis-Matchmaking-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/Concurrency-1%2C000%2B_Sockets-c6f432?style=for-the-badge&labelColor=17121f" alt="1000+ Concurrent Sockets" />
</p>

</div>

---

## 🎨 **Paper Light & Arcade Dark**

<table>
  <tr>
    <td align="center" width="50%">
      <strong>☀️ Paper Light Mode</strong><br /><br />
      <img src="./assets/preview-light.png" alt="Parallel Light Paper Mode" />
    </td>
    <td align="center" width="50%">
      <strong>🌙 Arcade Dark Mode</strong><br /><br />
      <img src="./assets/preview-dark.png" alt="Parallel Dark Arcade Mode" />
    </td>
  </tr>
</table>

---

## ✨ **What Makes Parallel Different**

- **⚡ Zero-Friction 1:1 Matchmaking**  
  No signups, no email, no profiles, no history. Pick your creature name, language, and up to 3 vibes — drop straight into a live room.
- **👾 Pixel-Art Creature Avatars**  
  Every stranger gets a deterministic crisp-edge pixel creature (`PixelPal`) seated across a dashed arcade stage.
- **🎮 5 Built-In Live Multiplayer Games**  
  Challenge your partner right inside the room without leaving the chat:
  - **♟️ Chess** *(3 Min Blitz, 10 Min Rapid, or Unlimited + Draw Offers)*
  - **🔴🟡 Connect 4**
  - **❌⭕ Tic-Tac-Toe**
  - **🟦 Dots & Boxes**
  - **⚡ Reaction Time Duel**
- **🔒 Ephemeral Privacy & Safety**  
  Zero database persistence — conversations evaporate when you hit `next →` or close the tab. Includes instant `Block` and Discord-backed `Report` tools.
- **🚀 Tuned for 1,000+ Concurrent Users**  
  Event-loop `netty-socketio` server with WebSocket + HTTP polling fallback, lean thread pools, and G1GC tuning.

---

## 🏗️ **Architecture**

```mermaid
flowchart LR
    Client["React 19 + Vite UI\n(Vercel)"] <-->|"WSS / Socket.IO\n+ Polling Fallback"| Proxy["Caddy Reverse Proxy\n(Auto HTTPS / 443)"]
    Proxy -->|"/socket.io/*"| Netty["Spring Boot 3 + Netty-SocketIO\n(Port 3001)"]
    Proxy -->|"/api/*"| REST["Spring Web REST API\n(Port 3002)"]
    Netty <--> Redis[("Redis\nQueue & Room State")]
    REST --> Discord["Discord Webhook\n(Safety Reports)"]
```

---

## 📁 **Repository Structure**

```text
parallel/
├── frontend/                  # React 19 + Vite + Tailwind CSS client
│   ├── src/
│   │   ├── components/        # PixelPal, HeaderBar, SafetyModal, SwipeableMessage, Games
│   │   ├── views/             # LobbyScreen, ChatInterface, StaticPage
│   │   └── config/            # Privacy, Terms & About copy
│   └── index.html
│
├── backend-spring/            # Java 17 + Spring Boot 3.2.5 + Netty-SocketIO
│   ├── src/main/java/com/guftaguu/
│   │   ├── config/            # SocketIOConfig, AppConfig
│   │   ├── controller/        # ReportController
│   │   ├── service/           # SessionStateService, DiscordService
│   │   └── socket/            # MatchmakingHandler, GameHandler, MessagingHandler
│   ├── oracle-setup.sh        # One-shot 24/7 Always-Free Oracle Cloud setup
│   ├── render-build.sh        # Automated JDK 17 + Gradle 8.14 build script
│   └── render-start.sh        # JVM memory-tuned startup script
│
└── assets/                    # README UI previews
```

---

## 🛠️ **Run Locally**

### 1. Start the Spring Boot Backend
Make sure **Java 17** and **Redis** are running locally:
```bash
cd backend-spring
./gradlew bootRun
```
> Socket.IO listens on `:3001` and REST API on `:3002`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173`** in two browser tabs to test instant 1:1 matchmaking and live games!

---

## ☁️ **Deploy 24/7 Always-On for Free (Oracle Cloud)**

Keep the backend online **24/7 with zero cold starts** and local Redis for **\$0/month** on an Oracle Cloud Always Free Ubuntu VM (`VM.Standard.A1.Flex`):

```bash
git clone https://github.com/akshaanxh/<YOUR_REPO_NAME>.git
cd <YOUR_REPO_NAME>/backend-spring
sudo bash oracle-setup.sh <YOUR_PUBLIC_IP>.nip.io
```

Then set `VITE_BACKEND_URL=https://<YOUR_PUBLIC_IP>.nip.io` in **Vercel → Environment Variables** and redeploy.

---

<div align="center">

**Built with ☕, WebSockets, and pixel-arcade energy.**  
*MIT License*

</div>
