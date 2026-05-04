// Импортируем Express
const express = require("express");

// Импортируем controller (логика работы с товарами)
const productsController = require("../controllers/productsController");

// Импортируем middleware (например, проверка токена)
const auth = require("../middlewares/auth");


// Создаём router (мини-сервер внутри Express)
const router = express.Router();


// =======================
// ROUTER-LEVEL MIDDLEWARE
// =======================

// Этот middleware будет срабатывать ТОЛЬКО для routes этого router
router.use((req, res, next) => {
  console.log("Products router middleware");

  // обязательно передаём дальше
  next();
});


// =======================
// AUTH MIDDLEWARE
// =======================

// Подключаем auth middleware ко всем routes ниже
router.use(auth);

// Это значит:
// любой запрос к /api/products → сначала пройдёт через auth


// =======================
// ROUTES
// =======================


// GET /api/products
// Получить список всех товаров
router.get("/", productsController.index);


// GET /api/products/:id
// Получить один товар по id
router.get("/:id", productsController.show);


// PATCH /api/products/:id
// Частично обновить товар (например только price)
router.patch("/:id", productsController.update);


// DELETE /api/products/:id
// Удалить товар
router.delete("/:id", productsController.remove);


// =======================
// EXPORT
// =======================

// Экспортируем router,
// чтобы подключить его в app.js
module.exports = router;