// ใส่ ID ไฟล์จาก Google Drive (ตั้งแชร์เป็น "ทุกคนที่มีลิงก์")
const CONFIG = {
  VIDEO_ID: '',   // วิดีโอ
  PHOTO1_ID: '',  // รูปลวดลายเรือ
  PHOTO2_ID: ''   // รูปเรือริมหาด
};

function doGet() {
  const page = HtmlService.createTemplateFromFile('Index');
  page.config = CONFIG;
  return page.evaluate()
    .setTitle('Korae Boat — Southern Thai Craft')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
