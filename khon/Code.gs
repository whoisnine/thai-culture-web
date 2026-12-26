// ใส่ ID ไฟล์จาก Google Drive (ตั้งแชร์เป็น "ทุกคนที่มีลิงก์")
const CONFIG = {
  VIDEO_ID: '',   // วิดีโอ
  PHOTO1_ID: '',  // รูปหัวโขน
  PHOTO2_ID: ''   // รูปนักแสดงโขน
};

function doGet() {
  const page = HtmlService.createTemplateFromFile('Index');
  page.config = CONFIG;
  return page.evaluate()
    .setTitle('Khon — Thai Masked Dance')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
