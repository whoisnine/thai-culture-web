// ใส่ ID ไฟล์จาก Google Drive (ตั้งแชร์เป็น "ทุกคนที่มีลิงก์")
const CONFIG = {
  VIDEO_ID: '',   // วิดีโอ
  PHOTO1_ID: '',  // photo1.jpg
  PHOTO2_ID: ''   // photo2.jpg
};

function doGet() {
  const page = HtmlService.createTemplateFromFile('Index');
  page.config = CONFIG;
  return page.evaluate()
    .setTitle('Bo Sang Umbrella — Traditional Thai Craft')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
