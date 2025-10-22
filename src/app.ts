import express from "express";
import cors from "cors";
import { envConfig } from "./config/env.config";
import authRouter from "./routers/auth.router";
import { notFoundMiddleware } from "./middlewares/not-found.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";
import productRouter from "./routers/product.router";
import transactionRouter from "./routers/transaction.router";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRouter);
app.use("/products", productRouter);
app.use("/transactions", transactionRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

const port = envConfig.PORT;
app.listen(port, () => console.log(`server running on port ${port}`));
