# Amar WiFi — স্মার্ট ওয়াইফাই হটস্পট ও প্যাকেজ ডিজাইন

**Amar WiFi** একটি আধুনিক, রেসপনসিভ ও সহজ স্ট্যাটিক ওয়েবসাইট ডিজাইন (HTML, CSS, JavaScript)। এতে কোনো জটিল বিল্ড সেটআপ বা ব্যাকএন্ড ডিপেন্ডেন্সি নেই—সরাসরি GitHub-এ আপলোড করে Vercel দিয়ে লাইভ করা যাবে।

## ফাইল সমূহ
- `index.html` — মূল ওয়েবসাইট ও সেকশনসমূহ
- `style.css` — রেসপনসিভ ডিজাইন ও স্টাইল
- `script.js` — লাইভ ক্যাপটিভ পোর্টাল ডেমো, প্যাকেজ ট্যাব, অর্ডার মডাল ডেমো ও ভাউচার চেকার

## GitHub ও Vercel দিয়ে লাইভ করার নিয়ম
1. GitHub-এ একটি নতুন রিপোজিটরি (যেমন: `amar-wifi`) তৈরি করুন।
2. এই ফোল্ডারের সব ফাইল (`index.html`, `style.css`, `script.js`, `README.md`) সেই রিপোজিটরিতে Push/Upload করুন:
   ```bash
   git init
   git add .
   git commit -m "Initial Amar WiFi design"
   git branch -M main
   git remote add origin https://github.com/<your-username>/amar-wifi.git
   git push -u origin main
   ```
3. [Vercel](https://vercel.com)-এ লগইন করে **Add New... → Project** ক্লিক করুন।
4. আপনার `amar-wifi` GitHub রিপোজিটরি সিলেক্ট করে **Deploy** বাটনে ক্লিক করুন (Framework Preset: `Other`, কোনো Build Command লাগবে না)।
5. কয়েক সেকেন্ডের মধ্যেই আপনার সাইট লাইভ হয়ে যাবে!
