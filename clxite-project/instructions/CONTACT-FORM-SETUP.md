# Настройка отправки формы обратной связи

## Вариант 1: PHP-скрипт (для хостинга с PHP)

Файл `public/send-email.php` уже создан и готов к использованию.

### Требования:
- PHP 7.0+
- Настроенная функция `mail()` на хостинге

### Настройка на хостинге:
1. Загрузите файл `send-email.php` в корень сайта
2. Убедитесь, что функция `mail()` включена на сервере
3. Проверьте права доступа к файлу (обычно 644)

### Если mail() не работает:
Используйте PHPMailer или Swiftmailer для отправки через SMTP:

```php
// Пример с PHPMailer
use PHPMailer\PHPMailer\PHPMailer;
require 'vendor/autoload.php';

$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = 'smtp.mail.ru';
$mail->SMTPAuth = true;
$mail->Username = 'noreply@clxite.ru';
$mail->Password = 'ваш_пароль';
$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mail->Port = 587;
```

---

## Вариант 2: Formspree.io (рекомендуется для простоты)

Бесплатный сервис для форм без бэкенда.

### Настройка:
1. Зайдите на https://formspree.io/
2. Зарегистрируйтесь (бесплатно)
3. Создайте новую форму
4. Укажите email: `m12_dred@mail.ru`
5. Получите уникальный ID формы (например: `xwpebann`)

### Обновите код в `src/App.jsx`:
```javascript
const response = await fetch('https://formspree.io/f/ВАШ_ID', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    message: formData.message,
    _replyto: formData.email
  })
})
```

Преимущества:
- Работает сразу, без настройки сервера
- Защита от спама
- Автоответы
- Уведомления

---

## Вариант 3: Web3Forms (альтернатива Formspree)

1. Зайдите на https://web3forms.com/
2. Получите Access Key
3. Обновите код:

```javascript
const response = await fetch('https://api.web3forms.com/submit', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    access_key: 'ВАШ_ACCESS_KEY',
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    message: formData.message
  })
})
```

---

## Текущая настройка

Сейчас форма настроена на использование локального PHP-скрипта `/send-email.php`.

**Для продакшена рекомендую:**
1. Использовать Formspree.io (проще всего)
2. Или настроить SMTP на хостинге

**Email получателя:** m12_dred@mail.ru
