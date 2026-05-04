// =======================
// 1. ENV (переменные окружения)
// =======================

// Загружает переменные из файла .env
// Например: PORT=5000
require("dotenv").config();


// =======================
// 2. ИМПОРТЫ
// =======================

// Express — создаём сервер
const express = require("express");

// CORS — разрешает запросы с других доменов (например с Next.js)
const cors = require("cors");

// Helmet — добавляет защитные HTTP-заголовки
const helmet = require("helmet");

// Подключаем router товаров
const productsRouter = require("./routers/productsRouter");

// Подключаем middleware для обработки ошибок
const errorHandler = require("./middlewares/errorHandler");


// =======================
// 3. СОЗДАНИЕ ПРИЛОЖЕНИЯ
// =======================

// Создаём Express-приложение (сервер)
const app = express();


// =======================
// 4. ПОРТ
// =======================

// Берём порт из .env или используем 3000
const PORT = process.env.PORT || 3000;


// =======================
// 5. GLOBAL MIDDLEWARE
// =======================

// Helmet — безопасность (ставит HTTP headers)
app.use(helmet());

// CORS — разрешаем frontend делать запросы
app.use(cors());

// express.json() — парсит JSON (req.body)
app.use(express.json());

// express.static — отдаёт файлы из папки public
// Например: public/index.html → http://localhost:3000/index.html
app.use(express.static("public"));


// =======================
// 6. ЛОГГЕР (middleware)
// =======================

// Выполняется при каждом запросе
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);

  // Передаём выполнение дальше
  next();
});


// =======================
// 7. TEST ROUTES
// =======================

// Проверка сервера (health check)
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});


// Проверка API (endpoint)
// Открываешь: http://localhost:3000/api
app.get("/api", (req, res) => {
  res.json({ message: "API is working 🚀" });
});


// Тест для проверки body (POST)
// Можно отправить JSON из Postman
app.post("/api/test-body", (req, res) => {
  console.log(req.body); // смотрим что пришло

  res.json({
    message: "Body received",
    body: req.body,
  });
});


// =======================
// 8. MAIN ROUTES
// =======================

// Все запросы вида:
// /api/products → идут в productsRouter
app.use("/api/products", productsRouter);


// =======================
// 9. ERROR HANDLER (ВСЕГДА В КОНЦЕ)
// =======================

// Ловит все ошибки из next(error)
app.use(errorHandler);


// =======================
// 10. ЗАПУСК СЕРВЕРА
// =======================

// Запускаем сервер на выбранном порту
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});