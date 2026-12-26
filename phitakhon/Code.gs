// ใส่ ID ไฟล์จาก Google Drive (ตั้งแชร์เป็น "ทุกคนที่มีลิงก์")
const CONFIG = {
  VIDEO_ID: '',   // วิดีโอ
  PHOTO1_ID: '',  // รูปหน้ากากผีตาโขน
  PHOTO2_ID: ''   // รูปขบวนแห่
};

function doGet() {
  const page = HtmlService.createTemplateFromFile('Index');
  page.config = CONFIG;
  return page.evaluate()
    .setTitle('Phi Ta Khon — Ghost Mask Festival')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
