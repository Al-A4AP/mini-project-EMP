import express, { Application } from "express";
import cors from "cors";
import { error } from "console";
//import { errorHandler } from "./middlewares/error.middleware";

// Routes - F1 (Dev 1) :
//import eventRoutes      from './modules/events/event.route'
//import ticketRoutes     from './modules/tickets/ticket.route'
//import transactionRoutes from './modules/transactions/transaction.route'
//import reviewRoutes     from './modules/reviews/review.route'

// Routes - F2 (Dev 2) :
//import authRoutes      from './modules/auth/auth.route'
//import referralRoutes  from './modules/referral/referral.route'
//import promotionRoutes from './modules/promotions/promotion.route'
//import dashboardRoutes from './modules/dashboard/dashboard.route'

const app: Application = express();

// Global middleware :
app.use(cors({ origin: process.env.DIRECT_URL || "http:/localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes :
//const API = "/api/v1";

//app.use(`${API}/auth`,         authRoutes)
//app.use(`${API}/referral`,     referralRoutes)
//app.use(`${API}/promotions`,   promotionRoutes)
//app.use(`${API}/dashboard`,    dashboardRoutes)
//app.use(`${API}/events`,       eventRoutes)
//app.use(`${API}/tickets`,      ticketRoutes)
//app.use(`${API}/transactions`, transactionRoutes)
//app.use(`${API}/reviews`,      reviewRoutes)

// Health Check :
app.get("/health", (_, res) => res.json({ status: "ok" }));

// Global Error Handler
//app.use(errorHandler);

export default app;
