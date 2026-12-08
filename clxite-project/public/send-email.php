<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Получаем данные из FormData (не JSON)
    $name = htmlspecialchars($_POST['name'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');
    $phone = htmlspecialchars($_POST['phone'] ?? '');
    $message = htmlspecialchars($_POST['message'] ?? '');
    
    $to = 'm12_dred@mail.ru';
    $subject = 'Новая заявка с сайта от ' . $name;
    
    // Создаем уникальный boundary для multipart письма
    $boundary = md5(time());
    
    // Headers для письма с вложениями
    $headers = "From: noreply@clxite.ru\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";
    
    // Тело письма
    $body = "--{$boundary}\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    
    $body .= "Новая заявка с сайта Клик сайт\n\n";
    $body .= "Имя: " . $name . "\n";
    $body .= "Email: " . $email . "\n";
    $body .= "Телефон: " . $phone . "\n\n";
    $body .= "Сообщение:\n" . $message . "\n\n";
    
    // Обработка прикрепленных файлов
    $attachments = [];
    if (!empty($_FILES)) {
        foreach ($_FILES as $key => $file) {
            if ($file['error'] == UPLOAD_ERR_OK) {
                $filename = basename($file['name']);
                $filetype = $file['type'];
                $filepath = $file['tmp_name'];
                
                // Читаем содержимое файла
                $content = file_get_contents($filepath);
                $content = chunk_split(base64_encode($content));
                
                // Добавляем файл к письму
                $body .= "\r\n--{$boundary}\r\n";
                $body .= "Content-Type: {$filetype}; name=\"{$filename}\"\r\n";
                $body .= "Content-Transfer-Encoding: base64\r\n";
                $body .= "Content-Disposition: attachment; filename=\"{$filename}\"\r\n\r\n";
                $body .= $content . "\r\n";
                
                $attachments[] = $filename;
            }
        }
    }
    
    // Добавляем информацию о файлах в текст письма
    if (!empty($attachments)) {
        $body .= "\r\n--{$boundary}\r\n";
        $body .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
        $body .= "Прикрепленные файлы: " . implode(', ', $attachments) . "\n";
    }
    
    $body .= "---\n";
    $body .= "Дата: " . date('d.m.Y H:i:s') . "\n";
    
    // Закрываем multipart
    $body .= "\r\n--{$boundary}--";
    
    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(['success' => true, 'message' => 'Заявка успешно отправлена']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Ошибка при отправке']);
    }
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Метод не поддерживается']);
}
?>
