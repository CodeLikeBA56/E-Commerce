import app from "./config/app.js";
import { PORT } from "./config/env.config.js";
import connectToMongoDB from "./config/mongoose.js";

connectToMongoDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`);
  });
}).catch((error) => {
  console.log(`Error connecting to server:${error}`);
});