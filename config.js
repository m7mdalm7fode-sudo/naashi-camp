// إعدادات موقع مخيم آل ناشي
//
// null  = استخدام شخصي: البيانات تنحفظ في متصفح الجهاز فقط.
// إعدادات Firebase = موقع مشترك لأعضاء المخيم (دخول بحساب Google وموافقة المدير).
//
// مثال:
// window.CAMP_FIREBASE = {
//   apiKey: "...",
//   authDomain: "....firebaseapp.com",
//   projectId: "...",
//   appId: "..."
// };
//
// هذي الإعدادات عادي تكون ظاهرة للناس، فهي مو كلمة سر.
// الحماية الحقيقية في ملف firestore.rules.

window.CAMP_FIREBASE = null;
