# Collab Code – Real-Time Collaborative Code Editor

Collab Code is a web-based real-time collaborative code editor and online code execution platform.

It allows multiple users to join the same coding room, write and edit code together in real time, provide custom input, and execute programs directly from the browser.

The project supports multiple programming languages and uses Docker containers for isolated code execution.

---

## 🚀 Features

- Real-time collaborative code editing
- Create and join coding rooms
- Unique invitation/room code
- Multiple users in the same coding session
- Real-time code synchronization using WebSocket
- Real-time language synchronization
- Real-time input synchronization
- Connected users display
- Monaco Code Editor
- Custom program input
- Program output display
- Execution time measurement
- Multi-language code execution
- Docker-based code execution
- Download source code
- Clear output
- Resource limits for code execution

---

## 💻 Supported Programming Languages

| Language | Docker Environment |
|----------|-------------------|
| Python | Python 3.9 |
| JavaScript | Node.js 18 |
| Java | Eclipse Temurin 17 |
| C++ | GCC |
| Go | Go 1.18 |
| Rust | Rust |

---

## 🛠️ Technologies Used

### Frontend

- React.js
- TypeScript
- Vite
- Monaco Editor
- Tailwind CSS
- Recoil
- React Icons

### Backend

- Node.js
- Express.js
- WebSocket (`ws`)

### Message Queue & Communication

- Redis
- Redis Queue
- Redis Pub/Sub

### Code Execution

- Docker
- Language-specific Docker Images

### Project Management

- Turborepo
- npm

---

## 🏗️ System Architecture

```text
                     COLLAB CODE
                          |
                          v
              +----------------------+
              | React + TypeScript   |
              | Monaco Code Editor   |
              +----------+-----------+
                         |
                +--------+--------+
                |                 |
               HTTP           WebSocket
                |                 |
                v                 v
       +---------------+   +---------------+
       | Express       |   | WebSocket     |
       | Server        |   | Server        |
       +-------+-------+   +-------+-------+
               |                   |
               |                   |
               +--------+----------+
                        |
                      Redis
                 Queue / PubSub
                        |
                        v
                 +-------------+
                 |   Worker    |
                 +------+------+
                        |
                        v
                     Docker
                        |
        +---------------+---------------+
        |       |       |       |       |
        v       v       v       v       v
     Python   Java   JavaScript  C++   Go/Rust
     Docker   Docker    Docker   Docker  Docker
        |       |        |        |       |
        +-------+--------+--------+-------+
                        |
                      Output
                        |
                        v
                      Redis
                        |
                        v
                 WebSocket Server
                        |
                        v
                     Frontend