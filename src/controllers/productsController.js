// Импортируем Zod — библиотека для валидации (проверки данных)
const { z } = require("zod");

// Импортируем service — он работает с данными (массив товаров)
const productsService = require("../services/productsService");


// =======================
// СХЕМЫ (VALIDATION)
// =======================

// Схема для id
// coerce → преобразует строку в число ("1" → 1)
// number → должно быть число
// int → целое число
// positive → больше 0
const idSchema = z.coerce.number().int().positive();


// Схема для обновления товара (req.body)
// optional() → поле можно не передавать
const updateProductSchema = z.object({
  name: z.string().min(2).optional(),   // строка минимум 2 символа
  price: z.number().positive().optional(), // число больше 0
  description: z.string().optional(),   // просто строка
});


// =======================
// CONTROLLERS
// =======================


// ===== 1. ПОЛУЧИТЬ ВСЕ ТОВАРЫ =====
// GET /api/products
function index(req, res) {
  // вызываем service → получаем все товары
  const products = productsService.findAll();

  // отправляем ответ клиенту в формате JSON
  res.json(products);
}


// ===== 2. ПОЛУЧИТЬ ОДИН ТОВАР =====
// GET /api/products/:id
function show(req, res, next) {
  // берём id из URL (req.params.id)
  // и валидируем через Zod
  const id = idSchema.parse(req.params.id);

  // ищем товар через service
  const product = productsService.findById(id);

  // если товар не найден
  if (!product) {
    const error = new Error("Product not found");
    error.status = 404; // статус ошибки

    // передаём ошибку в middleware обработки ошибок
    return next(error);
  }

  // если товар найден — отправляем его
  res.json(product);
}


// ===== 3. ОБНОВИТЬ ТОВАР =====
// PUT /api/products/:id
function update(req, res, next) {
  // валидируем id
  const id = idSchema.parse(req.params.id);

  // валидируем тело запроса (req.body)
  const data = updateProductSchema.parse(req.body);

  // обновляем товар через service
  const product = productsService.updateById(id, data);

  // если товар не найден
  if (!product) {
    const error = new Error("Product not found");
    error.status = 404;

    return next(error);
  }

  // возвращаем обновлённый товар
  res.json(product);
}


// ===== 4. УДАЛИТЬ ТОВАР =====
// DELETE /api/products/:id
function remove(req, res, next) {
  // валидируем id
  const id = idSchema.parse(req.params.id);

  // удаляем товар через service
  const product = productsService.deleteById(id);

  // если товар не найден
  if (!product) {
    const error = new Error("Product not found");
    error.status = 404;

    return next(error);
  }

  // возвращаем сообщение об удалении
  res.json({
    message: "Product deleted",
    product,
  });
}


// =======================
// EXPORT
// =======================

// экспортируем функции,
// чтобы router мог их использовать
module.exports = {
  index,
  show,
  update,
  remove,
};