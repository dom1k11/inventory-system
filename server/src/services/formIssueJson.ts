import fs from 'fs';
import path from 'path';
import os from 'os';

export function formIssueJson(data: any) {
  // 1. Генерируем имя файла
  const fileName = `issue-${Date.now()}.json`;
  const tempDir = os.tmpdir(); // например C:\Users\YOU\AppData\Local\Temp

  // 2. Куда сохранить (временная папка)
  const filePath = path.join(tempDir, fileName);

  // 3. Превращаем данные в JSON
  const jsonString = JSON.stringify(data, null, 2);

  // 4. Записываем файл
  fs.writeFileSync(filePath, jsonString, 'utf8');

  // 5. Читаем файл как buffer для OneDrive
  const buffer = fs.readFileSync(filePath);
  console.log('SERVICE GOT:', data);
  console.log(buffer)
  return {
    fileName,
    filePath,
    buffer,
  };
}
