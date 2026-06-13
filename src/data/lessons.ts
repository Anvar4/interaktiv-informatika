import type { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'Axborot va axborot jarayonlari',
    description: 'Axborot tushunchasi, uning turlari, o\'lchov birliklari va axborot jarayonlari haqida to\'liq ma\'lumot.',
    content: `Axborot — bu atrof-muhit, hodisalar, jarayonlar va voqealar to'g'risidagi ma'lumotlar yig'indisi bo'lib, insonning bilim darajasini oshiradi va uning faoliyatini boshqarishga yordam beradi.

**Axborotning asosiy xossalari:**
- Haqiqiylik — axborot to'g'ri va ishonchli bo'lishi kerak
- To'liqlik — axborot yetarli darajada bo'lishi kerak
- O'z vaqtida bo'lish — axborot kerak vaqtda taqdim etilishi kerak
- Tushunarlilik — axborot qabul qiluvchiga tushunarli bo'lishi kerak
- Foydalilik — axborot muayyan muammoni hal qilishga yordam berishi kerak

**Axborotning o'lchov birliklari:**
- 1 bit — eng kichik axborot birligi (0 yoki 1)
- 1 bayt = 8 bit
- 1 kilobayt (KB) = 1024 bayt
- 1 megabayt (MB) = 1024 KB
- 1 gigabayt (GB) = 1024 MB
- 1 terabayt (TB) = 1024 GB

**Axborot jarayonlari:**
Axborot jarayonlari — axborot bilan bajariladigan amallar ketma-ketligidir:
1. Axborotni yig'ish (to'plash)
2. Axborotni saqlash
3. Axborotni qayta ishlash
4. Axborotni uzatish
5. Axborotni taqdim etish
6. Axborotni yo'q qilish

**Axborot turlari:**
- Matnli axborot
- Grafik axborot
- Ovozli axborot
- Video axborot
- Raqamli axborot`,
    objectives: [
      'Axborot tushunchasini va uning xossalarini bilish',
      'Axborot o\'lchov birliklarini farqlash va hisoblash',
      'Axborot jarayonlarini tushunish va tasniflay olish',
      'Axborot turlarini farqlash',
    ],
    key_terms: [
      { term: 'Axborot', definition: 'Atrof-muhit, hodisalar va jarayonlar haqidagi ma\'lumotlar yig\'indisi' },
      { term: 'Bit', definition: 'Axborotning eng kichik o\'lchov birligi, 0 yoki 1 qiymat oladi' },
      { term: 'Bayt', definition: '8 bitdan iborat axborot o\'lchov birligi' },
      { term: 'Axborot jarayoni', definition: 'Axborot bilan bajariladigan amallar ketma-ketligi' },
      { term: 'Kodlash', definition: 'Ma\'lumotlarni maxsus belgilar tizimida ifodalash' },
    ],
    difficulty: 'Oson',
    duration: 45,
    category: 'Axborot asoslari',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    order: 1,
  },
  {
    id: '2',
    title: 'Kompyuter qurilmalari va operatsion tizimlar',
    description: 'Kompyuterning tarkibiy qismlari, apparat va dasturiy ta\'minot, operatsion tizimlar haqida.',
    content: `Kompyuter — axborotni avtomatik ravishda qayta ishlaydigan elektron qurilma bo'lib, u hardware va software qismlardan iborat.

**Asosiy qurilmalar (Hardware):**

*Protsessor (CPU — Central Processing Unit):*
- Kompyuterning "miyasi" hisoblanadi
- Barcha hisob-kitob amallarini bajaradi
- Tezligi GHz (gigagertz) bilan o'lchanadi

*Operativ xotira (RAM — Random Access Memory):*
- Joriy ishlanadigan ma'lumotlarni saqlaydi
- Kompyuter o'chirilganda ma'lumotlar yo'qoladi
- Hajmi GB bilan o'lchanadi

*Qattiq disk (HDD/SSD):*
- Doimiy xotira vazifasini bajaradi
- HDD — mexanik, SSD — elektron asosda ishlaydi
- SSD tezroq, HDD arzoni

*Videocard (GPU):*
- Tasvirni ekranga chiqaradi
- 3D grafikani qayta ishlaydi

*Motherboard (Ona plata):*
- Barcha qurilmalarni ulaydi
- Ularning o'zaro muloqotini ta'minlaydi

**Kirish qurilmalari:**
Klaviatura, sichqoncha, skaner, mikrofon, kamera, joystick

**Chiqish qurilmalari:**
Monitor, printer, dinamik, proyektor

**Operatsion tizimlar:**
- Windows — Microsoft kompaniyasi, eng keng tarqalgan
- macOS — Apple kompaniyasi, Mac kompyuterlar uchun
- Linux — ochiq kodli, bepul tarqatiladi
- Android — mobil qurilmalar uchun
- iOS — iPhone va iPad uchun

**OS vazifalari:**
1. Qurilmalarni boshqarish
2. Fayllarni boshqarish
3. Xotirani boshqarish
4. Foydalanuvchi interfeysi
5. Dasturlarni ishga tushirish`,
    objectives: [
      'Kompyuter qurilmalarini va ularning vazifalarini bilish',
      'Hardware va software farqini tushunish',
      'Asosiy operatsion tizimlarni tanish',
      'Kirish va chiqish qurilmalarini farqlash',
    ],
    key_terms: [
      { term: 'CPU', definition: 'Markaziy protsessor — kompyuterning asosiy hisoblash qurilmasi' },
      { term: 'RAM', definition: 'Operativ xotira — joriy ma\'lumotlarni vaqtincha saqlaydi' },
      { term: 'SSD', definition: 'Qattiq holat disk — tez va ishonchli saqlash qurilmasi' },
      { term: 'Operatsion tizim', definition: 'Kompyuter resurslarini boshqaruvchi asosiy dastur' },
      { term: 'Driver', definition: 'Qurilmani boshqarish uchun maxsus dastur' },
    ],
    difficulty: 'Oson',
    duration: 50,
    category: 'Kompyuter qurilmalari',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-02',
    updated_at: '2024-01-02',
    order: 2,
  },
  {
    id: '3',
    title: 'Algoritmlar va blok-sxemalar',
    description: 'Algoritm tushunchasi, uning xossalari, turli algoritm tuzilmalari va blok-sxema chizish.',
    content: `Algoritm — biron-bir masalani hal qilish uchun bajarilishi lozim bo'lgan aniq va ketma-ket amallar to'plamining tavsifi.

**Algoritmning asosiy xossalari:**
1. **Aniqlik** — har bir qadam aniq va bir ma'noli bo'lishi kerak
2. **Cheklilik** — algoritm chekli qadamlar bilan tugashi kerak
3. **Ommaviylik** — bir turdagi masalalar uchun ishlatilishi mumkin
4. **Natijaviylik** — algoritm natija berishi kerak
5. **Tushunarlilik** — bajaruvchiga tushunarli bo'lishi kerak

**Algoritm turlari:**
- Chiziqli (ketma-ket) — amallar navbat bilan bajariladi
- Tarmoqlanuvchi — shart asosida turli yo'llar tanlanadi
- Takrorlanuvchi (tsiklik) — ma'lum shart bajarilgunicha amallar takrorlanadi

**Blok-sxema belgilari:**
- Oval — boshlanish/tugash
- To'g'ri to'rtburchak — amal (hisoblash)
- Romb — shart (if-else)
- Parallelogram — kiritish/chiqarish
- O'q — yo'nalish

**Misol — sonni juft/toq aniqlash algoritmi:**
1. Boshlanish
2. Sonni kiritish (n)
3. n mod 2 = 0?
   - Ha → "Juft son" chiqarish
   - Yo'q → "Toq son" chiqarish
4. Tugash

**Psevdokod yozish:**
Psevdokod — algoritm mantiqini oddiy so'zlar bilan ifodalash usuli:
\`\`\`
BOSHLASH
  n kiritish
  AGAR n mod 2 = 0 UNDA
    "Juft" chiqarish
  AKS HOLDA
    "Toq" chiqarish
TUGASH
\`\`\``,
    objectives: [
      'Algoritm tushunchasini va xossalarini bilish',
      'Turli algoritm tuzilmalarini farqlash',
      'Blok-sxema chizish va o\'qiy olish',
      'Oddiy algoritmlarni psevdokodda yozish',
    ],
    key_terms: [
      { term: 'Algoritm', definition: 'Masalani hal qilish uchun aniq va ketma-ket amallar to\'plami' },
      { term: 'Blok-sxema', definition: 'Algoritmni grafik ko\'rinishda tasvirlaydigan chizma' },
      { term: 'Tsikl', definition: 'Ma\'lum shart bajarilgunicha takrorlanadigan amallar ketma-ketligi' },
      { term: 'Shart operatori', definition: 'Shartga qarab turli yo\'llardan birini tanlash operatori' },
      { term: 'Psevdokod', definition: 'Algoritmni oddiy so\'zlar bilan ifodalash usuli' },
    ],
    difficulty: 'O\'rta',
    duration: 55,
    category: 'Algoritmlar',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-03',
    updated_at: '2024-01-03',
    order: 3,
  },
  {
    id: '4',
    title: 'Dasturlash asoslari',
    description: 'Dasturlash tillari, o\'zgaruvchilar, shartlar, tsikllar va funksiyalar haqida asosiy tushunchalar.',
    content: `Dasturlash — kompyuterga buyruqlar ketma-ketligini yozish jarayoni. Bu buyruqlar dasturlash tili yordamida yoziladi.

**Dasturlash tillarining turlari:**
- **Past darajali tillar**: Assembler (mashina tiliga yaqin)
- **Yuqori darajali tillar**: Python, JavaScript, C++, Java
- **Skript tillar**: Python, PHP, JavaScript
- **Kompilatsiya qilinadigan**: C, C++, Java
- **Interpretatsiya qilinadigan**: Python, JavaScript

**Python — birinchi dasturlash tili sifatida:**

*O'zgaruvchilar:*
\`\`\`python
ism = "Ali"
yosh = 15
bahо = 4.5
to'g'ri_mi = True
\`\`\`

*Shartli operator:*
\`\`\`python
ball = 85
if ball >= 90:
    print("A'lo")
elif ball >= 75:
    print("Yaxshi")
else:
    print("Qoniqarli")
\`\`\`

*Tsikl:*
\`\`\`python
for i in range(1, 6):
    print(i)  # 1, 2, 3, 4, 5

while ball > 0:
    ball -= 10
\`\`\`

*Funksiya:*
\`\`\`python
def salomlash(ism):
    return f"Salom, {ism}!"

natija = salomlash("Barno")
print(natija)  # Salom, Barno!
\`\`\`

**Asosiy dasturlash tushunchalari:**
- **O'zgaruvchi** — qiymat saqlaydigan nom
- **Massiv/Ro'yxat** — bir turdagi qiymatlar to'plami
- **Funksiya** — qayta ishlatiladigan kod bloki
- **Sinf** — ma'lumotlar va metodlarni birlashtiruvchi qolip`,
    objectives: [
      'Dasturlash tillarini va ularning turlarini bilish',
      'O\'zgaruvchi, shart va tsikl tushunchalarini o\'zlashtirish',
      'Oddiy Python dasturlarini yozish',
      'Funksiyalar bilan ishlashni o\'rganish',
    ],
    key_terms: [
      { term: 'Dasturlash', definition: 'Kompyuterga buyruqlar ketma-ketligini yozish jarayoni' },
      { term: 'O\'zgaruvchi', definition: 'Qiymat saqlaydigan va nomi bor xotira maydoni' },
      { term: 'Tsikl', definition: 'Takrorlanadigan amallar uchun ishlatiluvchi boshqaruv tuzilmasi' },
      { term: 'Funksiya', definition: 'Muayyan vazifani bajaruvchi qayta ishlatiladigan kod bloki' },
      { term: 'Sintaksis', definition: 'Dasturlash tilining yozilish qoidalari to\'plami' },
    ],
    difficulty: 'O\'rta',
    duration: 60,
    category: 'Dasturlash',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-04',
    updated_at: '2024-01-04',
    order: 4,
  },
  {
    id: '5',
    title: 'Ma\'lumotlar bazasi asoslari',
    description: 'Ma\'lumotlar bazasi tushunchasi, jadvallar, so\'rovlar va SQL tilining asoslari.',
    content: `Ma'lumotlar bazasi (MB) — tartibli saqlangan va boshqariladigan ma'lumotlar to'plami. MB ni boshqarish uchun MBBT (ma'lumotlar bazasini boshqarish tizimi) ishlatiladi.

**Asosiy tushunchalar:**
- **Jadval** — ma'lumotlar satrlar va ustunlarda saqlanadi
- **Ustun (maydon)** — bir turdagi ma'lumotlar (ism, yosh, email)
- **Satr (yozuv)** — bitta ob'ekt haqidagi ma'lumotlar
- **Kalit** — jadvaldagi yozuvni noyob aniqlovchi maydon

**Jadval misoli — O'quvchilar:**
| id | ism      | familiya | yosh | sinf |
|----|----------|----------|------|------|
| 1  | Ali      | Karimov  | 15   | 9A   |
| 2  | Barno    | Rahimova | 16   | 10B  |
| 3  | Jahongir | Toshev   | 15   | 9A   |

**SQL — tizimga so'rov tili:**

*Ma'lumot olish:*
\`\`\`sql
SELECT * FROM oquvchilar;
SELECT ism, familiya FROM oquvchilar WHERE sinf = '9A';
\`\`\`

*Ma'lumot qo'shish:*
\`\`\`sql
INSERT INTO oquvchilar (ism, familiya, yosh, sinf)
VALUES ('Kamola', 'Yusupova', 14, '8C');
\`\`\`

*Ma'lumot yangilash:*
\`\`\`sql
UPDATE oquvchilar SET sinf = '10A' WHERE id = 1;
\`\`\`

*Ma'lumot o'chirish:*
\`\`\`sql
DELETE FROM oquvchilar WHERE id = 3;
\`\`\`

**Mashhur MBBT lar:**
- MySQL — veb-ilovalar uchun
- PostgreSQL — murakkab tizimlar uchun
- SQLite — yengil va qulay
- MongoDB — NoSQL, hujjatlarga asoslangan`,
    objectives: [
      'Ma\'lumotlar bazasi tushunchalarini o\'zlashtirish',
      'Jadval, maydon va yozuv tushunchalarini bilish',
      'SQL ning asosiy buyruqlarini qo\'llash',
      'Real ma\'lumotlar bazasi misollarini tahlil qilish',
    ],
    key_terms: [
      { term: 'Ma\'lumotlar bazasi', definition: 'Tartibli saqlangan va boshqariladigan ma\'lumotlar to\'plami' },
      { term: 'SQL', definition: 'Structured Query Language — ma\'lumotlar bazasiga so\'rov tili' },
      { term: 'Jadval', definition: 'Ma\'lumotlarni satr va ustunlarda saqlaydigan tuzilma' },
      { term: 'Birlamchi kalit', definition: 'Jadvaldagi har bir yozuvni noyob aniqlovchi maydon' },
      { term: 'MBBT', definition: 'Ma\'lumotlar bazasini boshqarish tizimi (MySQL, PostgreSQL)' },
    ],
    difficulty: 'O\'rta',
    duration: 55,
    category: 'Ma\'lumotlar bazasi',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-05',
    updated_at: '2024-01-05',
    order: 5,
  },
  {
    id: '6',
    title: 'Kompyuter tarmoqlari va internet',
    description: 'Tarmoq turlari, protokollar, internet ishlash printsiplari va veb-texnologiyalar.',
    content: `Kompyuter tarmog'i — bir-biri bilan ma'lumot almashish maqsadida ulangan kompyuterlar va qurilmalar tizimi.

**Tarmoq turlari:**
- **LAN (Local Area Network)** — mahalliy tarmoq (maktab, ofis)
- **MAN (Metropolitan Area Network)** — shahar tarmog'i
- **WAN (Wide Area Network)** — keng hududli tarmoq (Internet)
- **WLAN** — simsiz mahalliy tarmoq (Wi-Fi)

**Tarmoq qurilmalari:**
- **Router (Marshrutizator)** — tarmoqlar orasida ma'lumot yo'naltiradi
- **Switch (Kommutator)** — tarmoq ichida ma'lumot uzatadi
- **Modem** — internetga ulanish qurilmasi
- **Hub** — tarmoq qurilmalarini ulash markazi

**Internet va protokollar:**
Internet — dunyo bo'ylab ulangan tarmoqlar tarmog'i.

*Asosiy protokollar:*
- **TCP/IP** — internetning asosiy protokoli
- **HTTP/HTTPS** — veb-sahifalar uchun
- **FTP** — fayllarni uzatish uchun
- **SMTP/IMAP** — elektron pochta uchun
- **DNS** — domen nomlarini IP manzillarga aylantiradi

**IP manzil:**
Har bir qurilmaning tarmoqdagi manzili.
- IPv4: 192.168.1.100 (4 oktet, 32 bit)
- IPv6: 2001:0db8:85a3::8a2e (128 bit)

**Veb-texnologiyalar:**
- **URL** — internet manzili (https://www.google.com)
- **HTML** — veb-sahifa tuzilmasi
- **CSS** — veb-sahifa dizayni
- **JavaScript** — veb-sahifa interaktivligi

**Xavfsizlik:**
- **Firewall** — tarmoq xavfsizlik devori
- **VPN** — virtual xususiy tarmoq
- **SSL/TLS** — ma'lumotlarni shifrlash`,
    objectives: [
      'Kompyuter tarmoqlari turlarini bilish',
      'Asosiy tarmoq qurilmalarini farqlash',
      'Internet va protokollarni tushunish',
      'IP manzillar tizimini o\'zlashtirish',
    ],
    key_terms: [
      { term: 'Protokol', definition: 'Tarmoq orqali ma\'lumot uzatish qoidalari to\'plami' },
      { term: 'IP manzil', definition: 'Tarmoqdagi har bir qurilmaning noyob raqamli manzili' },
      { term: 'Router', definition: 'Tarmoqlar orasida ma\'lumotlarni yo\'naltiruvchi qurilma' },
      { term: 'DNS', definition: 'Domen nomlarini IP manzillarga aylantiruvchi tizim' },
      { term: 'Firewall', definition: 'Tarmoqni ruxsatsiz kirishdan himoya qiluvchi tizim' },
    ],
    difficulty: 'O\'rta',
    duration: 50,
    category: 'Tarmoqlar',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-06',
    updated_at: '2024-01-06',
    order: 6,
  },
  {
    id: '7',
    title: 'Kiberxavfsizlik asoslari',
    description: 'Kibertahdidlar, ulardan himoyalanish usullari, xavfsiz internet foydalanish qoidalari.',
    content: `Kiberxavfsizlik — kompyuter tizimlari, tarmoqlar va ma'lumotlarni ruxsatsiz kirish, o'g'irlash yoki buzishdan himoya qilish.

**Asosiy kibertahdidlar:**

*Zararli dasturlar (Malware):*
- **Virus** — fayllarni zararlaydi va ko'payadi
- **Troyan** — foydali dastur sifatida yashirinadi
- **Ransomware** — fayllarni shifrlab, pul talab qiladi
- **Spyware** — maxfiy ma'lumotlarni o'g'irlaydi

*Tarmoq hujumlari:*
- **Phishing** — qalbaki saytlar orqali ma'lumot o'g'irlash
- **DDoS** — serverga ortiqcha so'rovlar yuborish
- **Man-in-the-Middle** — aloqani tutib qolish
- **SQL Injection** — ma'lumotlar bazasiga hujum

**Himoya usullari:**

*Parollar:*
- Kamida 8 ta belgi ishlatish
- Katta va kichik harflar, raqamlar, maxsus belgilar
- Har sayt uchun turli parol
- Parol menejeri ishlatish

*Ikki faktorli autentifikatsiya (2FA):*
Paroldan tashqari qo'shimcha tasdiqlash (SMS, app)

*Xavfsiz internet:*
- HTTPS saytlardan foydalanish
- Noma'lum havolalarni bosmang
- Shaxsiy ma'lumotlarni ehtiyotkorlik bilan ulashish
- Dasturlarni rasmiy manbaalardan yuklab olish

**Shifrlash (Encryption):**
Ma'lumotlarni maxsus kalit yordamida o'qib bo'lmaydigan ko'rinishga aylantirish.
- **Simmetrik shifrlash**: AES
- **Asimmetrik shifrlash**: RSA
- **SSL/TLS**: Veb-trafikni shifrlash

**Kiberxavfsizlik mutaxassislari:**
- Etik xaker (Penetration tester)
- Xavfsizlik tahlilchisi
- Incident response mutaxassisi`,
    objectives: [
      'Asosiy kibertahdidlarni tanish va tushunish',
      'Zararli dasturlar turlarini bilish',
      'Himoya usullarini o\'zlashtirish',
      'Xavfsiz parol yaratish qoidalarini bilish',
    ],
    key_terms: [
      { term: 'Malware', definition: 'Kompyuterni zararlash uchun yaratilgan zararli dastur' },
      { term: 'Phishing', definition: 'Qalbaki saytlar orqali shaxsiy ma\'lumotlarni o\'g\'irlash' },
      { term: 'Shifrlash', definition: 'Ma\'lumotlarni maxsus kalit yordamida himoyalash jarayoni' },
      { term: '2FA', definition: 'Ikki faktorli autentifikatsiya — qo\'shimcha xavfsizlik qatlami' },
      { term: 'Firewall', definition: 'Ruxsatsiz tarmoq kirishini blokirovka qiluvchi tizim' },
    ],
    difficulty: 'O\'rta',
    duration: 50,
    category: 'Kiberxavfsizlik',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-07',
    updated_at: '2024-01-07',
    order: 7,
  },
  {
    id: '8',
    title: 'Sun\'iy intellekt va raqamli texnologiyalar',
    description: 'Sun\'iy intellekt, mashinali o\'qitish, neyron tarmoqlar va zamonaviy raqamli texnologiyalar.',
    content: `Sun'iy intellekt (SI) — kompyuter tizimlarining insoniy intellektni talab qiluvchi vazifalarni bajarishi.

**SI ning asosiy yo'nalishlari:**

*Mashinali o'qitish (Machine Learning):*
Kompyuterning ma'lumotlardan o'rganish qobiliyati:
- **Nazorat ostida o'qitish** — belgilangan ma'lumotlar asosida
- **Nazorat ostida bo'lmagan o'qitish** — naqshlarni mustaqil topish
- **Mustahkamlash orqali o'qitish** — mukofot va jazo asosida

*Chuqur o'qitish (Deep Learning):*
Ko'p qatlamli neyron tarmoqlar yordamida o'qitish.

*Tabiiy til qayta ishlash (NLP):*
Kompyuterning inson tilini tushunishi:
- ChatGPT, Google Translate
- Matn tahlili va generatsiyasi

*Kompyuter ko'rishi (Computer Vision):*
- Rasm va video tahlili
- Yuz tanish texnologiyasi
- Tibbiy tashxis

**Zamonaviy raqamli texnologiyalar:**

*Bulut hisoblash (Cloud Computing):*
Internet orqali server resurslaridan foydalanish:
- Amazon Web Services (AWS)
- Google Cloud
- Microsoft Azure

*Katta ma'lumotlar (Big Data):*
Ulkan hajmdagi ma'lumotlarni qayta ishlash.

*Narsalar interneti (IoT):*
Turli qurilmalarning internetga ulanishi.

*Blockchain:*
Taqsimlangan va o'zgarmas ma'lumotlar yozuvi.

*Virtual va kengaytirilgan haqiqat (VR/AR):*
- VR — to'liq virtual muhit
- AR — haqiqiy muhitga virtual ob'ektlar qo'shish

**SI ning ta'limdagi o'rni:**
- Adaptiv o'qitish tizimlari
- Avtomatik baholash
- Qiziqishga moslashtirish
- Virtual o'qituvchilar`,
    objectives: [
      'Sun\'iy intellektning asosiy yo\'nalishlarini bilish',
      'Mashinali o\'qitish tushunchasini tushunish',
      'Zamonaviy raqamli texnologiyalarni tanish',
      'SI ning ta\'limdagi imkoniyatlarini baholash',
    ],
    key_terms: [
      { term: 'Sun\'iy intellekt', definition: 'Kompyuter tizimlarining insoniy intellektga xos vazifalarni bajarish qobiliyati' },
      { term: 'Neyron tarmoq', definition: 'Insoniy miyani taqlid qiluvchi sun\'iy hisoblash tizimi' },
      { term: 'Machine Learning', definition: 'Kompyuterning ma\'lumotlardan o\'z-o\'zidan o\'rganish texnologiyasi' },
      { term: 'Big Data', definition: 'Ulkan hajmdagi ma\'lumotlarni qayta ishlash va tahlil qilish' },
      { term: 'IoT', definition: 'Narsalar interneti — qurilmalarning internetga ulanishi' },
    ],
    difficulty: 'Qiyin',
    duration: 65,
    category: 'Zamonaviy texnologiyalar',
    status: 'published',
    created_by: 'teacher-demo',
    created_at: '2024-01-08',
    updated_at: '2024-01-08',
    order: 8,
  },
];
