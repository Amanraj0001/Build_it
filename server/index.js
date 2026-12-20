import { fileURLToPath } from "node:url"
import express from "express"
import dotenv from "dotenv"
dotenv.config()
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import websiteRouter from "./routes/website.routes.js"
import billingRouter from "./routes/billing.routes.js"
import { stripeWebhook } from "./controllers/stripeWebhook.controller.js"

const app = express()

app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), stripeWebhook)
const port = process.env.PORT || 5000
if (process.env.RENDER_EXTERNAL_URL) process.env.FRONTEND_URL = process.env.RENDER_EXTERNAL_URL
const frontendUrl = process.env.FRONTEND_URL?.replace(/\/+$/, "")
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: [frontendUrl, "http://localhost:5173"].filter(Boolean),
    credentials: true
}))
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }))
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/website", websiteRouter)
app.use("/api/billing", billingRouter)


if (process.env.NODE_ENV === "production") {
    const dist = fileURLToPath(new URL("../client/dist/", import.meta.url))
    app.use(express.static(dist))
    app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => res.sendFile("index.html", {root: dist}))
}

app.listen(port, () => {
    console.log("server started")
    connectDb()
})