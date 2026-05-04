// src/middlewares/auth.js

// =======================
// AUTH MIDDLEWARE
// =======================

// Middleware — это функция, которая выполняется
// ДО того, как запрос попадёт в controller.
//
// Она может:
// ✔ проверить пользователя
// ✔ посмотреть headers
// ✔ остановить запрос
// ✔ или пропустить дальше

function auth(req, res, next) {

  // =======================
  // 1. req (request)
  // =======================
  // req — это объект запроса от клиента
  // в нём есть:
  // req.body        → данные из POST/PATCH
  // req.params      → параметры из URL (/products/:id)
  // req.headers     → заголовки запроса

  // =======================
  // 2. Authorization header
  // =======================

  // Берём заголовок Authorization
  // обычно там токен пользователя
  // например:
  // Authorization: Bearer abc123
  console.log("Authorization header:", req.headers.authorization);


  // =======================
  // 3. next()
  // =======================

  // next() — передаёт управление дальше
  //
  // если НЕ вызвать next():
  // ❌ запрос зависнет
  // ❌ controller НЕ выполнится
  //
  // если вызвать:
  // ✔ запрос пойдёт дальше (в следующий middleware или controller)
  next();
}


// =======================
// EXPORT
// =======================

// экспортируем middleware,
// чтобы подключить его в router
module.exports = auth;