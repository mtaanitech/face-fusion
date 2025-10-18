# Face-Fusion

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/emmyhenz/face-fusion)
[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/emmyhenz/face-fusion)
[![Deploy to Koyeb](https://www.koyeb.com/static/images/deploy.svg)](https://app.koyeb.com/deploy?template=https://github.com/emmyhenz/face-fusion)

A powerful Node.js-based Face Swap Application built with Express.js. Seamlessly swap faces in images or videos using advanced AI models. This repo is a fork of [emmyhenz/face-fusion](https://github.com/emmyhenz/face-fusion) for easy deployment and customization. Perfect for developers looking to host a quick face-swapping service.

## 🚀 Features

- **Real-time Face Swapping**: Upload source and target images/videos for instant swaps.
- **AI-Powered**: Leverages pre-trained models for high-quality results.
- **RESTful API**: Simple endpoints for integration into other apps.
- **File Upload Support**: Handles images (JPEG, PNG) and videos (MP4).
- **Scalable**: Built on Node.js for efficient handling of concurrent requests.
- **Easy Deployment**: One-click deploys to Render, Heroku, or Koyeb.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **AI/ML**: TensorFlow.js or ONNX Runtime (for face detection and swapping)
- **File Handling**: Multer for uploads
- **Dependencies**: See `package.json` for full list (e.g., sharp for image processing)

## 📦 Prerequisites

- Node.js (v18+)
- npm or yarn
- Git

## 🏗️ Local Installation & Setup

1. **Clone the Repo**:
   ```bash
   git clone https://github.com/emmyhenz/face-fusion.git
   cd face-fusion
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Environment Variables** (optional for local dev):
   Create a `.env` file in the root:
   ```
   PORT=3000
   MODEL_PATH=./models/face_swap.onnx  # Path to your AI model
   MAX_FILE_SIZE=10MB  # Limit upload size
   ```

4. **Run Locally**:
   ```bash
   npm start
   ```
   Your app will be available at `http://localhost:3000`. Test the `/swap` endpoint with tools like Postman.

## 🔗 API Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `POST` | `/swap` | Swap faces in uploaded files | Multipart form: `source` (image/video), `target` (image/video) |
| `GET` | `/health` | Check app status | None |
| `POST` | `/upload` | Test file upload | Multipart form: `file` |

Response example for `/swap`:
```json
{
  "success": true,
  "resultUrl": "https://your-app.com/output/face-swapped.mp4",
  "processingTime": "2.5s"
}
```

## ☁️ Deployment

This repo is optimized for quick deploys to free tiers on modern PaaS platforms. Use the buttons at the top for one-click setup!

### Deploy to Render (Recommended - Free Tier with Autoscaling)

1. Click the **Deploy to Render** button above (connects your GitHub fork).
2. Sign up/log in to [Render](https://render.com).
3. Select **Web Service** > Connect your GitHub repo.
4. Configure:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**: Add any from `.env` (e.g., `PORT` is auto-set).
5. Click **Create Web Service**. Your app deploys in ~2 minutes at `https://your-app-name.onrender.com`.

*Tip*: Render auto-deploys on git pushes. Free tier includes 750 hours/month.

### Deploy to Heroku (Classic Choice)

1. Click the **Deploy to Heroku** button above.
2. Log in to [Heroku](https://heroku.com) and authorize GitHub.
3. In the Heroku dashboard:
   - Create a new app.
   - Under **Deployment**, connect your repo and enable automatic deploys.
4. Set buildpack: `heroku buildpacks:set heroku/nodejs`.
5. Add Procfile (create if missing):
   ```
   web: npm start
   ```
6. Scale dynos: `heroku ps:scale web=1`.
7. Set env vars: `heroku config:set PORT=1` (Heroku assigns $PORT).
8. Deploy: `git push heroku main`. Access at `https://your-app.herokuapp.com`.

*Tip*: Free dynos sleep after 30min inactivity; upgrade for always-on.

### Deploy to Koyeb (Serverless & Global Edge)

1. Click the **Deploy to Koyeb** button above.
2. Sign up at [Koyeb](https://koyeb.com).
3. Select **GitHub** deployment > Choose your forked repo.
4. Configure:
   - **Builder**: Dockerfile (if present) or Node.js buildpack.
   - **Run Command**: `npm start`.
   - **Ports**: Expose 3000 (or $PORT).
5. Add env vars in the service settings.
6. Deploy! Your app goes live at `https://your-app-name.koyeb.app`.

*Tip*: Koyeb offers native autoscaling and global distribution. Free tier: 1 service, 512MB RAM.

## 🤝 Contributing

Fork this repo, make changes, and submit a PR! Issues and stars welcome.

1. Fork & clone.
2. Create a feature branch: `git checkout -b feature/amazing-feature`.
3. Commit: `git commit -m 'Add amazing feature'`.
4. Push: `git push origin feature/amazing-feature`.
5. Open a Pull Request.

## ⚠️ Limitations & Notes

- **Performance**: Heavy AI processing may timeout on free tiers; consider paid plans for production.
- **Models**: Download required AI models to `./models/` before running.
- **Legal**: Ensure uploaded content respects privacy and copyrights.
- **Fork Origin**: Original by [EmmyHenz](https://github.com/emmyhenz) – check there for core updates.

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

---

⭐ **Star this repo if it helps!** Questions? Open an issue. Built with ❤️ By EmmyHenz for easy AI deploys.
