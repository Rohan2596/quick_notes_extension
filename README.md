# 📝 Quick Notes

**Quick Notes** is a simple Chrome extension that lets you jot down short notes instantly — right from your browser toolbar. Notes are saved locally, so your data stays private and accessible anytime.

---

## 🚀 Features
- Clean and minimal popup notepad  
- Auto-saves notes locally using Chrome storage  
- No internet or account required  
- Lightweight and fast  

---

## 🧩 Installation

1. Download or clone this repository.  
2. Open Chrome and go to `chrome://extensions/`.  
3. Enable **Developer Mode** (toggle in the top-right).  
4. Click **Load unpacked** and select this project’s folder.  
5. You’ll see the **Quick Notes** icon appear in your toolbar.

---

## ⚙️ Permissions
The extension uses only:
- **`storage`** — to save notes locally on your device.

---

## 🔒 Privacy
Quick Notes does **not** collect or share any personal data.  
All notes remain stored locally.  
See the [Privacy Policy](privacy.html) for more information.

---

## 👨‍💻 Developer
**Name:** Rohan Ravindra Kadam  
**Version:** 1.0  
**License:** MIT (or specify another if applicable)

---

## 📄 Manifest Overview
```json
{
  "manifest_version": 3,
  "name": "Quick Notes",
  "version": "1.0",
  "description": "Simple popup notepad that saves notes locally.",
  "permissions": ["storage"]
}
