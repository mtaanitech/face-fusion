# Orivo Face

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/mtaanitech/face-fusion)
[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/mtaanitech/face-fusion)
[![Deploy to Koyeb](https://www.koyeb.com/static/images/deploy.svg)](https://app.koyeb.com/deploy?template=https://github.com/mtaanitech/face-fusion)

A powerful Node.js-based face swap application built with Express.js. Seamlessly swap faces in images or videos using AI models.

## 🚀 Features

- **Real-time Face Swapping**: Upload source and target images or videos for instant swaps.
- **AI-Powered**: Uses AI models for face detection and swapping.
- **RESTful API**: Simple endpoints for integration into other applications.
- **File Upload Support**: Handles images (JPEG, PNG) and videos (MP4).
- **Scalable**: Built on Node.js for efficient concurrent request handling.
- **Easy Deployment**: One-click deployment to Render, Heroku, or Koyeb.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **AI/ML**: TensorFlow.js or ONNX Runtime
- **File Handling**: Multer
- **Image Processing**: Sharp

## 📦 Prerequisites

- Node.js (v18+)
- npm or yarn
- Git

## 🏗️ Local Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mtaanitech/face-fusion.git
   cd face-fusion
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create an optional `.env` file:
   ```text
   PORT=3000
   MODEL_PATH=./models/face_swap.onnx
   MAX_FILE_SIZE=10MB
   ```

4. Start the application:
   ```bash
   npm start
   ```

   Open `http://localhost:3000`.

## 🔗 API Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `POST` | `/swap` | Swap faces in uploaded files | Multipart form: `source` and `target` |
| `GET` | `/health` | Check application status | None |
| `POST` | `/upload` | Test file upload | Multipart form: `file` |

Example response:

```json
{
  "success": true,
  "resultUrl": "https://your-app.example/output/face-swapped.mp4",
  "processingTime": "2.5s"
}
```

## ☁️ Deployment

### Render

1. Connect this repository to Render.
2. Select **Web Service**.
3. Use `npm install` as the build command.
4. Use `npm start` as the start command.
5. Configure environment variables and deploy.

### Heroku

1. Connect this repository to Heroku.
2. Set the Node.js buildpack.
3. Use `web: npm start` in the `Procfile`.
4. Deploy the `main` branch.

### Koyeb

1. Connect this repository to Koyeb.
2. Use the Node.js builder or Dockerfile.
3. Use `npm start` as the run command.
4. Configure the port and environment variables.

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a pull request.

## ⚠️ Limitations

- Heavy AI processing may time out on free hosting tiers.
- Required models must be available in `./models/`.
- Uploaded content must respect privacy and copyright laws.

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

## 👤 Author

Alex Musau
