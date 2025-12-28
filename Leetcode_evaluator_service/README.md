# AlgoCode Backend - Distributed Code Execution Platform

![AlgoCode Architecture](https://github.com/user-attachments/assets/45980a80-fe63-480a-b8bc-8989f51bc5d4)

AlgoCode is a comprehensive backend system for a competitive programming platform that provides distributed code execution, problem management, and real-time submission handling. The system is built using a microservices architecture with message queues for asynchronous processing.

## 🏗️ System Architecture

The platform consists of four main microservices that work together to provide a complete code execution and evaluation system:

### 1. **Algocode-Evaluator-Service** (TypeScript)
- **Purpose**: Core code execution engine using Docker containers
- **Port**: Not specified (configured in serverConfig)
- **Key Features**:
  - Sandboxed code execution using Docker containers
  - Support for multiple programming languages (Python, Java, C++)
  - Queue-based job processing with BullMQ
  - Real-time execution monitoring with BullBoard dashboard

### 2. **Algocode-Problem-Service** (JavaScript/Node.js)
- **Purpose**: Manages coding problems, test cases, and problem metadata
- **Database**: MongoDB with Mongoose ODM
- **Key Features**:
  - CRUD operations for coding problems
  - Difficulty levels (easy, medium, hard)
  - Language-specific code stubs
  - Markdown-based problem descriptions with sanitization

### 3. **AlgoCode-Submission-Service** (JavaScript/Fastify)
- **Purpose**: Handles user submissions and orchestrates the evaluation workflow
- **Database**: MongoDB for submission persistence
- **Key Features**:
  - Submission management and status tracking
  - Integration with Problem Service for test case retrieval
  - Queue-based submission processing
  - Real-time status updates via Socket Service

### 4. **AlgoCode-Socket-Service** (JavaScript/Socket.IO)
- **Purpose**: Real-time communication between clients and backend
- **Key Features**:
  - WebSocket connections for real-time updates
  - Redis-based session management
  - Real-time submission result broadcasting

## 🛠️ Technologies & Tools Used

### **Core Technologies**
- **Node.js**: Runtime environment for all services
- **TypeScript**: Type-safe development for Evaluator Service
- **JavaScript**: Implementation language for other services

### **Web Frameworks**
- **Express.js**: Web framework for Evaluator, Problem, and Socket services
- **Fastify**: High-performance web framework for Submission Service

### **Databases & Storage**
- **MongoDB**: Primary database with Mongoose ODM
- **Redis**: Message broker and session storage
- **IORedis**: Redis client for Node.js

### **Message Queue & Job Processing**
- **BullMQ**: Robust queue system for job processing
- **Bull Board**: Web UI for monitoring queue jobs and workers

### **Containerization & Code Execution**
- **Docker**: Container runtime for isolated code execution
- **Dockerode**: Docker API client for Node.js
- **Container Images**: 
  - Python 3.x for Python code execution
  - OpenJDK for Java code execution
  - GCC compiler for C++ code execution

### **Validation & Type Safety**
- **Zod**: Runtime type validation and schema validation
- **Custom validation middleware**: Request validation layer

### **Development & Build Tools**
- **ESLint**: Code linting and style enforcement
- **TypeScript Compiler**: Type checking and transpilation
- **Nodemon**: Development server with hot reload
- **Concurrently**: Running multiple npm scripts simultaneously

### **HTTP & Communication**
- **Axios**: HTTP client for inter-service communication
- **Socket.IO**: Real-time bidirectional communication
- **CORS**: Cross-origin resource sharing

### **Documentation & Content Processing**
- **Marked**: Markdown to HTML conversion
- **Sanitize-HTML**: HTML sanitization for security
- **Turndown**: HTML to Markdown conversion
- **Winston**: Logging framework with MongoDB transport

## 🔄 System Workflow & Queue Processing

### **Submission Flow**
```
User Submits Code → Submission Service → Evaluation Queue → Evaluator Service → Docker Execution → Result Queue → Socket Service → Real-time Update
```

### **Detailed Workflow**

1. **Submission Creation**:
   - User submits code through Submission Service
   - Service fetches problem details from Problem Service
   - Code is wrapped with language-specific templates
   - Submission is stored in MongoDB with "Pending" status
   - Job is added to Submission Queue

2. **Code Evaluation**:
   - Submission Worker picks up job from queue
   - Creates appropriate executor (Python/Java/C++) using Factory pattern
   - Spins up isolated Docker container for code execution
   - Executes code against test cases with timeout protection
   - Captures stdout/stderr and execution status

3. **Result Processing**:
   - Evaluation results are added to Evaluation Queue
   - Evaluation Worker processes results
   - Sends results to Socket Service for real-time updates
   - Updates submission status in database

### **Queue Architecture**

#### **Submission Queue**
- **Purpose**: Queues code submissions for evaluation
- **Worker**: `SubmissionWorker`
- **Job Type**: `SubmissionJob`
- **Processing**: Executes code in Docker containers

#### **Evaluation Queue**
- **Purpose**: Handles evaluation results and notifications
- **Worker**: `evaluationWorker`
- **Job Type**: `EvaluationJob`
- **Processing**: Sends results via Socket Service

#### **Sample Queue**
- **Purpose**: Development and testing queue
- **Worker**: `SampleWorker`
- **Processing**: Sample job processing for testing

## 🐳 Docker Integration

### **Container Strategy Pattern**
The system uses a Strategy Pattern for different language executors:

- **PythonExecutor**: Executes Python code in Python Docker containers
- **JavaExecutor**: Compiles and runs Java code in OpenJDK containers
- **CppExecutor**: Compiles and executes C++ code with GCC

### **Container Lifecycle**
1. **Image Pulling**: Automatically pulls required Docker images
2. **Container Creation**: Creates isolated containers with resource limits
3. **Code Execution**: Runs user code with input test cases
4. **Stream Processing**: Captures and processes stdout/stderr streams
5. **Cleanup**: Automatically removes containers after execution

### **Security Features**
- **Sandboxing**: Code runs in isolated Docker containers
- **Timeout Protection**: Prevents infinite loops with execution timeouts
- **Resource Limits**: Memory and CPU constraints on containers
- **Network Isolation**: Containers have no network access

## 📊 Monitoring & Debugging

### **BullBoard Dashboard**
- **URL**: `http://localhost:{PORT}/ui`
- **Features**:
  - Real-time queue monitoring
  - Job status tracking
  - Worker performance metrics
  - Failed job inspection

### **Logging System**
- **Winston Logger**: Structured logging with multiple transports
- **MongoDB Logging**: Persistent log storage
- **Console Logging**: Development debugging

## 🗄️ Database Schema

### **Problem Schema (MongoDB)**
```javascript
{
  title: String (required),
  description: String (required),
  difficulty: Enum ['easy', 'medium', 'hard'],
  testCases: [
    {
      input: String,
      output: String
    }
  ],
  codeStubs: [
    {
      language: Enum ["CPP", "JAVA", "PYTHON"],
      startSnippet: String,
      endSnippet: String,
      userSnippet: String
    }
  ],
  editorial: String
}
```

### **Submission Schema (MongoDB)**
```javascript
{
  userId: String (required),
  problemId: String (required),
  code: String (required),
  language: String (required),
  status: Enum ["Pending", "Success", "RE", "TLE", "MLE", "WA"]
}
```

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v14 or higher)
- Docker and Docker Compose
- MongoDB instance
- Redis instance

### **Installation**

1. **Clone the repository**
```bash
git clone <repository-url>
cd AlgoCodeBackend
```

2. **Install dependencies for each service**
```bash
# Evaluator Service
cd Algocode-Evaluator-Service
npm install

# Problem Service
cd ../Algocode-Problem-Service
npm install

# Submission Service
cd ../AlgoCode-Submission-Service
npm install

# Socket Service
cd ../AlgoCode-Socket-Service
npm install
```

3. **Set up environment variables**
Create `.env` files in each service directory with required configurations.

4. **Start services**
```bash
# Evaluator Service (with BullBoard dashboard)
cd Algocode-Evaluator-Service
npm run dev

# Problem Service
cd Algocode-Problem-Service
npm run dev

# Submission Service
cd AlgoCode-Submission-Service
npm start

# Socket Service
cd AlgoCode-Socket-Service
node src/server.js
```

### **Development Setup**

For TypeScript services (Evaluator Service):
```bash
npm run dev  # Runs TypeScript compiler in watch mode + nodemon
```

For JavaScript services:
```bash
npm run dev  # or npm start
```

## 🔧 Configuration

### **Required Environment Variables**
- Database connection strings (MongoDB)
- Redis connection details
- Docker configuration
- Port configurations for each service
- Service URLs for inter-service communication

### **Docker Images Required**
- `python:3.x` - For Python code execution
- `openjdk:latest` - For Java code execution
- `gcc:latest` - For C++ code execution

## 📈 Performance & Scalability

### **Queue-Based Architecture Benefits**
- **Horizontal Scaling**: Add more workers to handle increased load
- **Fault Tolerance**: Failed jobs can be retried automatically
- **Resource Management**: Control concurrent executions
- **Monitoring**: Track performance metrics and bottlenecks

### **Docker Container Optimization**
- **Image Caching**: Reduces container startup time
- **Resource Limits**: Prevents resource exhaustion
- **Cleanup Automation**: Automatic container removal

## 🔒 Security Considerations

- **Code Sandboxing**: All user code runs in isolated Docker containers
- **Input Validation**: Zod schema validation for all inputs
- **HTML Sanitization**: Safe rendering of problem descriptions
- **Resource Limits**: Protection against resource abuse
- **Network Isolation**: Containers have no external network access

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes following the existing code style
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

---

**Note**: This is a comprehensive backend system designed for educational and competitive programming platforms. The microservices architecture allows for easy scaling and maintenance while providing robust code execution capabilities.
