
import express from "express";
import helmet from "helmet";
import cors from "cors";

import customerRoutes from "./src/routes/customer.route.js";
import serviceRoutes from './src/routes/service.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());

app.use(
  cors({
    origin:
      process.env.FRONTEND_ORIGIN || "http://localhost:4200",
  })
);

app.use(express.json());
app.use("/api/customers", customerRoutes);
app.use('/api/services', serviceRoutes);

try {
  await sequelize.authenticate();
  console.log('Database connected successfully');
} catch (error) {
  console.error('Database connection failed:', error.message);
}
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
