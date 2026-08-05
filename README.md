# 🏭 العبد للأغذية — البوابة الشاملة (PWA)

نظام إدارة الجودة الشامل لشركة العبد للأغذية — جاهز للرفع على GitHub Pages وتحويله APK عبر PWABuilder.

---

## 📁 هيكل المشروع

```
elabd-pwa/
├── index.html          ← البرنامج الرئيسي الكامل
├── manifest.json       ← إعدادات PWA
├── sw.js               ← Service Worker
├── .nojekyll           ← تعطيل Jekyll في GitHub Pages
├── icons/              ← أيقونات بكل الأحجام
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   └── icon-512.png
└── README.md
```

---

## 🚀 خطوات الرفع على GitHub Pages

1. اعمل **New Repository** في GitHub (اسم مثلاً: `elabd-portal`)
2. ارفع كل الملفات عليه
3. روح **Settings → Pages → Source → Deploy from branch → main → / (root)**
4. انتظر دقيقة واحدة وهيظهرلك الرابط:  
   `https://YOUR_USERNAME.github.io/elabd-portal/`

---

## 📱 تحويل APK عبر PWABuilder

1. افتح: **https://www.pwabuilder.com/**
2. الصق رابط GitHub Pages في الصندوق
3. اضغط **Start** وانتظر الفحص
4. لو ظهرت ✅ كلها — اضغط **Package for stores**
5. اختار **Android → Generate Package**
6. حمّل الـ APK أو AAB

---

## ✅ متطلبات PWA (كلها موجودة)

- [x] `manifest.json` بكل البيانات المطلوبة
- [x] Service Worker فعّال مع cache strategy
- [x] أيقونات بالأحجام المطلوبة (192 و 512 إلزامية)
- [x] HTTPS عبر GitHub Pages
- [x] `start_url` صحيح
- [x] `display: standalone`

---

> النظام من تطوير فريق العبد للأغذية — جميع الحقوق محفوظة
