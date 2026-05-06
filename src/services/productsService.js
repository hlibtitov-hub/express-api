//1. Создаёт Express-приложение
//2. Подключает middleware
//3. Подключает routes
//4. Запускает сервер
// src/services/productsService.js
// Service — это слой, который работает с данными.
// Важно: service НЕ работает с req/res.
// Он просто получает данные, обрабатывает их и возвращает результат.

// =======================
// 1. ВРЕМЕННЫЕ ДАННЫЕ
// =======================

// Это временный массив товаров.
// Пока у нас нет настоящей базы данных, массив заменяет БД.
let products = [
  {
    id: 1,
    name: "Ноутбук",
    price: 999,
    description: "Мощный ноутбук",
  },
  {
    id: 2,
    name: "Мышь",
    price: 25,
    description: "Беспроводная мышь",
  },
];

// nextId нужен для создания нового уникального id.
// Как AUTO_INCREMENT в базе данных.
let nextId = 3;


// =======================
// 2. ПОЛУЧИТЬ ВСЕ ТОВАРЫ
// =======================

// GET /api/products
// Аналог SQL: SELECT * FROM products;
function findAll() {
  return products;
}


// =======================
// 3. НАЙТИ ТОВАР ПО ID
// =======================

// GET /api/products/:id
// id приходит из URL как строка, например "1".
// Поэтому Number(id) превращает "1" в 1.
function findById(id) {
  const product = products.find((product) => product.id === Number(id));

  // Если товар найден → возвращаем товар.
  // Если не найден → возвращаем null.
  return product || null;
}


// =======================
// 4. СОЗДАТЬ НОВЫЙ ТОВАР
// =======================

// POST /api/products
// body — это req.body из controller.
// Например:
// {
//   "name": "Клавиатура",
//   "price": 50,
//   "description": "Механическая клавиатура"
// }
function create(body) {
  // Достаём нужные поля из body.
  const { name, price, description } = body;

  // Создаём новый объект товара.
  const product = {
    id: nextId++, // сначала ставит id, потом увеличивает nextId на 1
    name,
    price,
    description,
  };

  // Добавляем новый товар в массив.
  products.push(product);

  // Возвращаем созданный товар обратно в controller.
  return product;
}


// =======================
// 5. ОБНОВИТЬ ТОВАР
// =======================

// PATCH /api/products/:id
// id — какой товар обновить.
// body — какие поля изменить.
function update(id, body) {
  // findIndex ищет индекс товара в массиве.
  // Если товар найден → вернёт 0, 1, 2...
  // Если не найден → вернёт -1.
  const index = products.findIndex((product) => product.id === Number(id));

  // Если товара нет — возвращаем null.
  // Потом controller отправит ошибку 404.
  if (index === -1) {
    return null;
  }

  // Обновляем товар.
  // ...products[index] → старые данные
  // ...body → новые данные
  //
  // Если body содержит только price,
  // остальные поля сохранятся.
  products[index] = {
    ...products[index],
    ...body,
  };

  // Возвращаем обновлённый товар.
  return products[index];
}


// =======================
// 6. УДАЛИТЬ ТОВАР
// =======================

// DELETE /api/products/:id
function remove(id) {
  // Ищем индекс товара.
  const index = products.findIndex((product) => product.id === Number(id));

  // Если не найден — возвращаем null.
  if (index === -1) {
    return null;
  }

  // Сохраняем товар перед удалением,
  // чтобы потом вернуть его в ответе.
  const deletedProduct = products[index];

  // Удаляем 1 элемент по найденному индексу.
  products.splice(index, 1);

  // Возвращаем удалённый товар.
  return deletedProduct;
}


// =======================
// 7. EXPORT
// =======================

// Экспортируем функции,
// чтобы productsController мог их использовать.
module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};