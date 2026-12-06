export const mcq = (id, text, options, correct, extra = {}) => ({ id, text, type: 'mcq', options, correct, points: 1, ...extra });
export const tf = (id, text, correct) => ({ id, text, type: 'mcq', options: ['To‘g‘ri', 'Noto‘g‘ri'], correct: correct ? 'A' : 'B', points: 1 });
export const fill = (id, text, accepted, extra = {}) => ({ id, text, type: 'fill', accepted, points: 1, ...extra });
export const manual = (id, text, points = 2, extra = {}) => ({ id, text, type: 'manual', points, ...extra });

const definitions = [
  'A — Veb-sayt fayllari internetda joylashishi uchun server resursi va xizmati.',
  'B — Domen nomiga mos IP manzilni topishga yordam beruvchi tizim.',
  'C — Sayt yoki xizmatga murojaat qilishda ishlatiladigan, odam o‘qiy oladigan nom.',
  'D — Fayllarni internet orqali masofaviy serverlarda saqlash va ulardan foydalanish xizmati.',
  'E — Tarmoqdagi qurilma yoki tarmoq interfeysini aniqlash uchun ishlatiladigan manzil.',
  'F — Fayllardagi o‘zgarishlar tarixini kuzatish va versiyalarni boshqarish tizimi.',
  'G — Git repositorylarini internetda saqlash va jamoaviy ishlash platformasi.',
  'H — Brauzer va server o‘rtasidagi aloqani TLS orqali himoyalaydigan veb protokol.'
];
const pairOptions = Object.fromEntries(definitions.map((d, i) => [String.fromCharCode(65 + i), d]));

const foundationQuestions = [
  mcq('cf-q1','Kompyuterning asosiy hisoblash va buyruqlarni bajarish qurilmasi qaysi?',['SSD','CPU','Monitor','Klaviatura'],'B'),
  mcq('cf-q2','RAM xotiraning asosiy vazifasi nima?',['Fayllarni doimiy saqlash','Ishlayotgan dasturlar ma’lumotlarini vaqtincha saqlash','Tasvirni ekranga chiqarish','Internetga ulash'],'B'),
  mcq('cf-q3','Operatsion tizimning asosiy vazifasi qaysi?',['Faqat rasm tahrirlash','Qurilmalar va dasturlar ishini boshqarish','Faqat internetni tezlatish','Faqat fayllarni siqish'],'B'),
  mcq('cf-q4','Windows File Explorer’da yangi papka yaratish uchun qaysi tugmalar birikmasi ishlatiladi?',['Ctrl + Shift + N','Ctrl + C','Alt + F4','Win + L'],'A'),
  mcq('cf-q5','Google Chrome qanday dastur?',['Operatsion tizim','Veb-brauzer','Antivirus','Qidiruv tizimi'],'B'),
  mcq('cf-q6','DNS qanday vazifani bajaradi?',['Domen nomini IP manzilga moslashtiradi','Kompyuterni virusdan tozalaydi','Fayllarni arxivlaydi','Elektron xat yuboradi'],'A'),
  mcq('cf-q7','HTTPS ning HTTP dan muhim farqi nimada?',['Faqat tezroq ishlaydi','Internetsiz ishlaydi','TLS orqali aloqani shifrlaydi','Faqat rasm ochadi'],'C'),
  mcq('cf-q8','Git asosan nima uchun ishlatiladi?',['Video montaj qilish','Fayllardagi o‘zgarishlar tarixini boshqarish','Antivirus tekshiruvi','Elektron pochta yuborish'],'B'),
  mcq('cf-q9','Quyidagilardan qaysi biri bulutli saqlash xizmatiga misol?',['Google Drive','Calculator','Task Manager','BIOS'],'A'),
  mcq('cf-q10','Phishing nima?',['Kompyuter xotirasini tozalash','Fayllarni zaxiralash','Soxta xabar yoki sayt orqali maxfiy ma’lumotni qo‘lga kiritishga urinish','Klaviaturada tez yozish'],'C'),
  tf('cf-tf1','Printer ma’lumotni kompyuterga kirituvchi qurilma hisoblanadi.',false),
  tf('cf-tf2','Elektron xatga hujjat, rasm yoki boshqa faylni biriktirib yuborish mumkin.',true),
  tf('cf-tf3','Antivirus o‘rnatilgan bo‘lsa, boshqa xavfsizlik qoidalariga rioya qilish shart emas.',false),
  tf('cf-tf4','Klaviaturaga qaramasdan, to‘g‘ri barmoqlar bilan yozishni mashq qilish tezlik va aniqlikni oshirishi mumkin.',true),
  tf('cf-tf5','Raqamli savodxonlik internetdagi ma’lumot ishonchliligini baholash va shaxsiy ma’lumotni ehtiyot qilishni ham o‘z ichiga oladi.',true),
  tf('cf-tf6','Qog‘oz hujjatni PDF formatiga skanerlashning o‘zi to‘liq raqamli transformatsiya hisoblanadi.',false),
  tf('cf-tf7','SSD elektr ta’minoti uzilganda ham ma’lumotlarni saqlab qoladi.',true),
  tf('cf-tf8','Veb-brauzer va qidiruv tizimi aynan bir xil tushuncha.',false),
  ...[
    ['IP manzil','E'],['Domen','C'],['Hosting','A'],['DNS','B'],['Git','F'],['GitHub','G'],['Bulutli xizmat','D'],['HTTPS','H']
  ].map(([term, correct], i) => mcq(`cf-pair${i+1}`,`${term} atamasiga mos ta’rifni tanlang.`,Object.values(pairOptions),correct)),
  manual('cf-case1','Kompyuter sekin ishlayapti. Task Manager’da Memory 95% ko‘rsatilgan, bir nechta keraksiz dastur ochiq. Qaysi vositani ishlatib holatni tekshirasiz? Qaysi ko‘rsatkichga qaraysiz? Muammoni kamaytirish uchun bitta xavfsiz chorani ayting.',3),
  manual('cf-case2','Noma’lum yuboruvchidan “Akkauntingiz yopiladi, havolaga kiring va parolingizni tasdiqlang” degan xat keldi. Bu qanday xavf bo‘lishi mumkin? Birinchi navbatda nima qilmaslik kerak? Xabarni qanday xavfsiz tekshirasiz?',3),
  manual('cf-case3','Jamoangiz umumiy hujjat ustida ishlaydi. Faqat jamoa a’zolari hujjatni tahrir qila olishi kerak. Bulutli xizmatda hujjatni qanday yaratib, qanday ruxsat bilan ulashasiz? Nega havolani hammaga ochiq qilmaslik kerak?',3),
  manual('cf-practical1','AMALIY TOPSHIRIQ A — TEAM CPU. Windows’da Settings → System → About bo‘limidan Processor va Installed RAM ma’lumotlarini toping. Ctrl + Shift + Esc orqali Task Manager’ni ochib Performance bo‘limida CPU va Memory holatini ko‘rsating. CPU, RAM va SSD vazifalarini farqlab yozing.',5),
  manual('cf-practical2','AMALIY TOPSHIRIQ B — TEAM RAM. Ish stolida CF_Team_RAM nomli papka yarating. Ichida topshiriq.txt faylini yaratib “Computer Foundation” va jamoa nomini yozing. Fayl nomini hisobot.txt deb o‘zgartiring va nusxasini yarating. Bajarilgan ishni qisqacha yozing.',5),
  manual('cf-practical3','AMALIY TOPSHIRIQ C — TEAM SSD. GitHub’da computer-foundation-team nomli Private repository yarating, README.md fayliga loyiha nomi va kamida 3 satr mazmun yozing, commit qiling. Agar GitHub/internet bo‘lmasa, Google Drive’da hujjat yaratib, o‘qituvchi ko‘rsatgan ruxsat bilan ulashing. Bajarilgan ishni yozing.',5)
];

const itQuestions = [
  mcq('it-1','Kompyuterning asosiy vazifalari qaysi javobda to‘g‘ri berilgan?',['Qabul qilish, saqlash, qayta ishlash, chiqarish','Faqat yozish va chop etish','Faqat internetga ulanish','Faqat rasm ko‘rsatish'],'A'),
  mcq('it-2','HTML asosan nima uchun ishlatiladi?',['Saytning tashqi ranglarini tanlash','Web-sahifaning tuzilishini yaratish','Kompyuter viruslarini o‘chirish','Fayllarni bulutga yuklash'],'B'),
  mcq('it-3','Apple iPhone telefonlarida qaysi operatsion tizim ishlatiladi?',['Windows','Linux','iOS','Android'],'C'),
  mcq('it-4','1 Byte necha bitga teng?',['2 bit','4 bit','8 bit','16 bit'],'C'),
  mcq('it-5','Google Drive’ning asosiy vazifasi qaysi?',['Fayllarni internetda saqlash va ulashish','Protsessor tezligini oshirish','Windowsni o‘rnatish','Virus yaratish'],'A'),
  mcq('it-6','Web-saytda foydalanuvchi ko‘radigan menyu, matn va tugmalar qaysi qismga tegishli?',['Back-end','Front-end','Database','Server xotirasi'],'B'),
  mcq('it-7','Kompyuter o‘chirilganda qaysi xotiradagi vaqtinchalik ma’lumotlar yo‘qoladi?',['SSD','HDD','RAM','USB fleshka'],'C'),
  mcq('it-8','`git add README.md` buyrug‘i nima qiladi?',['README.md faylini staging area’ga tayyorlaydi','GitHub repository’ni o‘chiradi','Faylni brauzerda ochadi','Yangi branch yaratadi'],'A'),
  mcq('it-9','Google Sheets’da formula odatda qaysi belgi bilan boshlanadi?',['#','@','=','%'],'C'),
  mcq('it-10','Bulutdagi hujjatni o‘qituvchi faqat ko‘rishi kerak. Qaysi ruxsat mos?',['Editor','Commenter','Viewer','Owner'],'C'),
  mcq('it-11','Lokal Git loyihasi tayyor, commit qilingan va GitHub repository manzili `origin` sifatida ulangan. `main` branch’ni masofaviy repository’ga birinchi marta yuborish uchun qaysi buyruq mos?',['git status','git push -u origin main','git init','git clone origin main'],'B'),
  mcq('it-12','Data Science jarayonining to‘g‘ri ketma-ketligini toping.',['Tahlil → yig‘ish → xulosa → tozalash → vizualizatsiya','Yig‘ish → tozalash → tahlil → vizualizatsiya → xulosa','Vizualizatsiya → xulosa → yig‘ish → tahlil → tozalash','Tozalash → xulosa → yig‘ish → vizualizatsiya → tahlil'],'B'),
  mcq('it-13','Kompyuter o‘chib qolsa ham qaysi ma’lumot odatda saqlash qurilmasida qoladi?',['RAM’dagi saqlanmagan vaqtinchalik ma’lumot','SSD/HDD’da saqlangan fayllar','Faqat protsessor keshidagi ma’lumot','Ishlayotgan dastur oynasining RAM nusxasi'],'B'),
  mcq('it-14','Machine Learning (ML) haqida qaysi fikr to‘g‘ri?',['ML — AI’ning bir qismi bo‘lib, misol ma’lumotlardan naqshlarni o‘rganadi','ML faqat kompyuter viruslarini aniqlash uchun ishlatiladi','ML internet brauzerining boshqa nomi','ML ma’lumot yig‘ishni talab qilmaydi'],'A'),
  mcq('it-15','Sizga bank nomidan “10 daqiqada hisobingiz yopiladi, parol va SMS kodni kiriting” degan xat keldi. Bu holatni eng to‘g‘ri qanday baholaysiz?',['Oddiy reklama, havolani bosish kerak','Phishing alomati; havolani bosmasdan rasmiy manbadan tekshirish kerak','Antivirusni o‘chirib qo‘yish kerak','SMS kodni yuborish xavfsiz'],'B'),
  tf('it-16','Brauzer internetning o‘zi emas, internet xizmatlariga kirish vositasidir.',true),
  tf('it-17','CSS web-sahifaning asosiy tuzilishini yaratadi, HTML esa faqat ranglarni belgilaydi.',false),
  tf('it-18','SSD mexanik aylanadigan disk va harakatlanuvchi bosh yordamida ishlaydi.',false),
  tf('it-19','`git status` loyiha holatini ko‘rsatadi, lekin o‘z-o‘zidan GitHub’ga fayl yubormaydi.',true),
  tf('it-20','Trojan foydali dasturga o‘xshab ko‘rinishi, lekin ishga tushganda yashirin zararli amal bajarishi mumkin.',true),
  fill('it-21','1 Byte = ______ bit.',['8','8 bit']),
  fill('it-22','HTML sahifa tuzilishini yaratadi, ______ esa uning tashqi ko‘rinishini belgilaydi.',['CSS']),
  fill('it-23','Joriy papkada yangi lokal Git repository boshlash buyrug‘i: `git ______`.',['init']),
  fill('it-24','Staging area’dagi o‘zgarishlarni izoh bilan Git tarixiga saqlash buyrug‘i: `git ______ -m "Izoh"`.',['commit']),
  fill('it-25','Veb-sahifa yoki resursning aniq internet manzili ______ deb ataladi.',['URL']),
  ...[
    ['CPU','D'],['RAM','F'],['SSD','G'],['Staging area','E'],['Branch','B'],['URL','H'],['Phishing','A'],['Raqamli iz (Digital footprint)','C']
  ].map(([term, key], i) => mcq(`it-${26+i}`,`${26+i}. ${term} atamasiga mos ta’rifni tanlang.`,[
    'A — Internetdagi soxta xabar yoki sayt orqali maxfiy ma’lumotni qo‘lga kiritishga urinish.',
    'B — Loyihadagi alohida ish yo‘nalishi; asosiy tarmoqdan ajratib ishlash imkonini beradi.',
    'C — Foydalanuvchining internetdagi faoliyati natijasida qoladigan ma’lumotlar izi.',
    'D — Kompyuterning buyruqlarni bajaradigan markaziy qayta ishlash qurilmasi.',
    'E — Commitdan oldin tanlangan o‘zgarishlar tayyorlanadigan oraliq maydon.',
    'F — Tezkor, vaqtinchalik xotira; kompyuter o‘chirilganda undagi ma’lumot yo‘qoladi.',
    'G — Mexanik qismlarsiz, chiplar asosida ishlaydigan doimiy saqlash qurilmasi.',
    'H — Internetdagi sahifa yoki resursning aniq manzili.'
  ],key)),
  manual('it-34','Universitet portalida talaba ko‘radigan menyu va tugmalar bor. Loginni tekshirish, arizani qayta ishlash va ma’lumotni bazaga yozish esa sahifa ortida bajariladi. Qaysi qism Front-end, qaysi qism Back-end? API qanday vazifani bajaradi?',2),
  manual('it-35','Kompyuteringiz o‘chib qoldi. Ochiq dasturdagi saqlanmagan ish yo‘qoldi, ammo SSD’da avval saqlangan hujjatlar qoldi. Buni RAM va doimiy saqlash qurilmasi vazifalari bilan izohlang.',2),
  manual('it-36','Siz Google Drive’dagi hujjatni faqat o‘qituvchingiz ko‘rishini xohlaysiz. Uni qanday ulashasiz va qaysi ruxsatni tanlaysiz? Nima uchun “havolaga ega har kim” sozlamasini ehtiyotkorlik bilan ishlatish kerak?',2),
  manual('it-37','Noma’lum yuboruvchidan “Hisobingiz bloklanadi” degan email keldi. Xatda havola, ilova va SMS kodni kiritish talabi bor. Kamida ikkita xavfsiz harakatni yozing.',2),
  manual('it-38','Sizga egasini bilmagan USB-fleshka berildi. Uni ishlatishdan oldin va kompyuterga ulaganingizdan keyin qanday ehtiyot choralarini ko‘rasiz?',2),
  manual('it-39','Git amaliyoti: `git-mashq` nomli papkada lokal repository yaratib, `README.md` faylini birinchi commitga saqlash uchun kerakli buyruqlar ketma-ketligini yozing: papka yaratish, papkaga kirish, git init, README.md yaratish, staging area’ga qo‘shish, commit yaratish.',2),
  manual('it-40','HTML/CSS amaliyoti: HTML faylingizga `style.css` nomli CSS faylni ulash uchun kerakli HTML qatorini yozing. So‘ng `<h1>` va `<p>` teglarining vazifasini qisqacha ayting.',2),
  manual('it-41','DevOps jarayoni: quyidagi bosqichlarni koddan foydalanuvchigacha bo‘lgan mantiqiy ketma-ketlikka keltiring: TEST, PLAN, DEPLOY, CODE, MONITOR, BUILD, RELEASE, OPERATE.',2)
];

const flow60Data = [
  ['Algoritm deb nimaga aytiladi?',['Kompyuterning texnik qurilmalari to‘plamiga','Faqat dasturlash tilida yozilgan buyruqlarga','Masalani hal qilish uchun bajariladigan aniq va tartibli amallar ketma-ketligiga','Ma’lumotlarni saqlash usuliga'],'C'],
  ['Algoritmni bajaradigan obyekt qanday ataladi?',['Ijrochi','Kompilyator','Dasturlash tili','Konsol'],'A'],
  ['Ijrochining buyruqlar tizimi deganda nima tushuniladi?',['Algoritmning yakuniy natijasi','Dasturda ishlatiladigan ranglar to‘plami','Faqat kompyuter tushunadigan kod','Ijrochi tushunadigan va bajara oladigan buyruqlar to‘plami'],'D'],
  ['Algoritmning aniqlik xususiyati nimani bildiradi?',['Algoritm bir necha marta takrorlanishini','Har bir buyruq bir xil ma’noda tushunilishini va ikki xil talqin qilinmasligini','Algoritm faqat kompyuterda bajarilishini','Algoritmda albatta rasm bo‘lishini'],'B'],
  ['Ketma-ketlik (diskretlik) xususiyati nimani anglatadi?',['Algoritm faqat bitta buyruqdan iborat bo‘lishini','Algoritm natijasiz tugashini','Algoritm alohida, aniq qadamlarga bo‘linib tartib bilan bajarilishini','Algoritm faqat matn bilan tasvirlanishini'],'C'],
  ['Natijaviylik xususiyatiga ko‘ra algoritm qanday bo‘lishi kerak?',['Cheklangan sondagi qadamlardan keyin natija berishi kerak','Cheksiz davom etishi kerak','Faqat bitta buyruqni bajarishi kerak','Faqat chizma ko‘rinishida bo‘lishi kerak'],'A'],
  ['Tushunarlilik xususiyati nimani talab qiladi?',['Buyruqlar faqat ingliz tilida yozilishini','Algoritmda faqat sonlardan foydalanilishini','Har bir qadam rasm bilan berilishini','Buyruqlar ijrochi tushunadigan shaklda bo‘lishini'],'D'],
  ['Ommaviylik xususiyati nimani anglatadi?',['Algoritm faqat bitta masalaga mos kelishini','Algoritm bir turdagi ko‘plab masalalar uchun qo‘llanila olishini','Algoritm faqat bir marta ishlatilishini','Algoritm faqat dasturchi tomonidan bajarilishini'],'B'],
  ['Algoritmni oddiy gaplar va qadamlar ro‘yxati orqali ifodalash usuli qaysi?',['So‘zli (og‘zaki) tavsif','Blok-sxema','Psevdokod','Mashina kodi'],'A'],
  ['Blok-sxema algoritmni qanday tasvirlaydi?',['Faqat matematik formulalar bilan','Faqat oddiy matn bilan','Geometrik shakllar va strelkalar yordamida','Faqat dasturlash tili kodlari bilan'],'C'],
  ['Psevdokod nima?',['Kompyuterning ichki xotirasi','Oddiy til va dasturlash tiliga o‘xshash yozuv aralashmasi','Blok-sxemadagi strelka','Algoritmning yakuniy natijasi'],'B'],
  ['Dasturlash tili nima?',['Algoritmni qog‘ozda chizish usuli','Foydalanuvchi bilan muloqot oynasi','O‘zgaruvchilarni kuzatish oynasi','Kompyuter bajaradigan aniq kod yoziladigan til'],'D'],
  ['Algoritmlarning asosiy uchta turi qaysilar?',['Katta, kichik va o‘rta','Chiziqli, tarmoqlanuvchi va takrorlanuvchi','Matnli, sonli va belgili','Kiritish, chiqarish va saqlash'],'B'],
  ['Chiziqli algoritmning asosiy belgisi qaysi?',['Amallar yuqoridan pastga ketma-ket bajariladi, shart va takrorlash bo‘lmaydi','Har bir qadamda shart tekshiriladi','Amallar doim takrorlanadi','Algoritm faqat ikkita yo‘nalishga ajraladi'],'A'],
  ['Tarmoqlanuvchi algoritm qanday ishlaydi?',['Barcha amallar faqat bir marta ketma-ket bajariladi','Buyruqlar alifbo tartibida bajariladi','Shartga qarab ikki yoki undan ortiq yo‘ldan biri tanlanadi','Bir xil buyruq shartsiz takrorlanadi'],'C'],
  ['Takrorlanuvchi algoritmning vazifasi nima?',['Algoritmni faqat matn ko‘rinishida chiqarish','O‘zgaruvchini e’lon qilish','Dastur tilini o‘zgartirish','Ma’lum amallarni bir necha marta takrorlash'],'D'],
  ['IPO modeli qaysi ketma-ketlikni bildiradi?',['Input → Process → Output','Output → Input → Process','Process → Output → Input','Input → Output → Process'],'A'],
  ['IPO modelidagi Input bosqichining vazifasi nima?',['Natijani ekranga chiqarish','Ma’lumotlarni kiritish','Hisoblashni bajarish','Dasturni tugatish'],'B'],
  ['IPO modelidagi Process bosqichida nima bajariladi?',['Foydalanuvchidan ma’lumot so‘raladi','Dastur oynasi yopiladi','Hisoblash va qayta ishlash amallari bajariladi','Faqat natija ekranga chiqariladi'],'C'],
  ['Algoritmik fikrlashning asosiy mazmuni qaysi javobda berilgan?',['Kompyuter qismlarini ta’mirlash','Tayyor kodni yodlab olish','Dastur oynasining rangini tanlash','Muammoni tahlil qilib, yechimni aniq bosqichlarga ajratib fikrlash'],'D'],
  ['Rasmning 1-shakli qaysi blok-sxema elementini bildiradi?',['Kiritish','Boshlanish / Tugash','Shart','Jarayon'],'B',{image:'assets/blok-sxema-elementlari.png'}],
  ['Rasmning 2-shakli qaysi vazifaga mos?',['Natijani chiqarish','Siklni tashkil qilish','Hisoblashni bajarish','Ma’lumotlarni kiritish (Input)'],'D',{image:'assets/blok-sxema-elementlari.png'}],
  ['Rasmning 3-shakli qaysi vazifani bildiradi?',['Natijani chiqarish (Output)','Dasturni boshlash','Shartni tekshirish','O‘zgaruvchini e’lon qilish'],'A',{image:'assets/blok-sxema-elementlari.png'}],
  ['Rasmning 4-shakli qaysi blokka mos keladi?',['Input','Output','Jarayon (Process)','Decision'],'C',{image:'assets/blok-sxema-elementlari.png'}],
  ['Rasmning 5-shakli qanday vazifani bajaradi?',['Ma’lumot kiritadi','Shartni tekshiradi va yo‘nalishni tanlaydi','Dasturni tugatadi','Natijani ekranga chiqaradi'],'B',{image:'assets/blok-sxema-elementlari.png'}],
  ['Rasmning 6-shakli qaysi element?',['Main / End','Input','Process','Sikl (Loop)'],'D',{image:'assets/blok-sxema-elementlari.png'}],
  ['Rasmning 7-shakli nimani bildiradi?',['Oqim chizig‘i, amallarning bajarilish tartibini ko‘rsatadi','O‘zgaruvchini e’lon qilish','Shartni tekshirish','Natijani chiqarish'],'A',{image:'assets/blok-sxema-elementlari.png'}],
  ['Kitobdagi blok-sxemada Input va Output bloklari qaysi geometrik shakldan foydalanadi?',['Romb','Oval','Parallelogramm','To‘g‘ri to‘rtburchak'],'C'],
  ['Blok-sxemada shartni tekshirish uchun qaysi shakl ishlatiladi?',['Oval','Romb','Parallelogramm','To‘g‘ri to‘rtburchak'],'B'],
  ['Flowgorithm’dagi Declare bloki qanday vazifani bajaradi?',['O‘zgaruvchini e’lon qiladi','Natijani konsolga chiqaradi','Foydalanuvchidan qiymat oladi','Shartni tekshiradi'],'A'],
  ['Flowgorithm’dagi Assign blokining asosiy vazifasi qaysi?',['Dasturni tugatish','Foydalanuvchidan ma’lumot so‘rash','O‘zgaruvchiga qiymat berish yoki hisoblash','Dasturga izoh qo‘shish'],'C'],
  ['Input bloki nima uchun ishlatiladi?',['Natijani ko‘rsatish uchun','Foydalanuvchidan ma’lumot kiritishni so‘rash uchun','O‘zgaruvchini o‘chirish uchun','Siklni to‘xtatish uchun'],'B'],
  ['Output blokining vazifasi nima?',['Shartni tekshirish','Qiymatni o‘zgaruvchiga yozish','Ma’lumotni kiritish','Xabar yoki natijani ekranga chiqarish'],'D'],
  ['Main / End bloklari nimani bildiradi?',['Dasturning boshlanishi va tugashini','Ma’lumotni kiritish va chiqarishni','Hisoblash va qiymat berishni','Shart va siklni'],'A'],
  ['Flowgorithm’dagi While, For, Do bloklari qaysi turga kiradi?',['Input','Output','Loop','Declare'],'C'],
  ['Call blokining vazifasi nima?',['Konsolni ochish','Boshqa funksiyani chaqirish','O‘zgaruvchini e’lon qilish','Dasturga izoh yozish'],'B'],
  ['Comment bloki nima uchun ishlatiladi?',['Dasturga izoh yozish uchun; bajarilishiga ta’sir qilmaydi','Foydalanuvchidan son kiritish uchun','Hisoblashni bajarish uchun','Siklni takrorlash uchun'],'A'],
  ['Console oynasi qanday vazifani bajaradi?',['Blok-sxema ranglarini o‘zgartiradi','O‘zgaruvchilar ro‘yxatini saqlaydi','Dastur kodini boshqa tilga tarjima qiladi','Dastur bilan muloqot qiladi: xabarlar va kiritilgan ma’lumotlarni ko‘rsatadi'],'D'],
  ['Variable Watch oynasida nima ko‘rsatiladi?',['Dastur faylining nomi','Blok-sxemaning ranglari','O‘zgaruvchilar va ularning joriy qiymatlari','Faqat xatoliklar ro‘yxati'],'C'],
  ['Source Code Viewer oynasining vazifasi nima?',['Foydalanuvchidan ma’lumot olish','Blok-sxemaga mos dastur kodini tanlangan tilda ko‘rsatish','O‘zgaruvchilar qiymatini o‘zgartirish','Dasturni saqlash'],'B'],
  ['Flowgorithm’da yangi dastur ochilganda ishchi maydonda odatda qaysi ikkita asosiy blok bo‘ladi?',['Input va Output','If va Loop','Declare va Assign','Main va End'],'D'],
  ['Flowgorithm’da algoritm bloklari bir-biriga qanday bog‘lanadi?',['Rangli fonlar bilan','Jadval satrlari bilan','Strelkalar (oqim chiziqlari) bilan','Faqat matnli izohlar bilan'],'C'],
  ['Dastur bajarilayotganda o‘zgaruvchilarning joriy qiymatlarini qaysi oynadan kuzatish mumkin?',['Variable Watch','Source Code Viewer','Help','File'],'A'],
  ['Kitobdagi foydalanuvchi bilan salomlashish dasturida ism uchun qaysi e’lon to‘g‘ri ishlatiladi?',['Declare Integer ism','Declare String ism','Input String ism','Output String ism'],'B'],
  ['Quyidagi buyruqlardan qaysi biri matnni to‘g‘ri chiqaradi?',['Output Salom','Input "Salom"','Declare String "Salom"','Output "Salom"'],'D'],
  ['Flowgorithm’da matn va o‘zgaruvchi qiymatini bitta Output ifodasida birlashtirish uchun qaysi belgi ishlatiladi?',['+','=','&','#'],'C'],
  ['Flowgorithm’da matnli qiymatni Output orqali chiqarishda matn qanday yozilishi kerak?',['Qavs ichida','Qo‘shtirnoq ichida','Romb ichida','Faqat katta harflarda'],'B'],
  ['Flowgorithm dasturida saqlangan loyiha faylining kengaytmasi qaysi?',['.docx','.html','.pptx','.fprg'],'D'],
  ['Flowgorithm interfeysi tilini o‘zgartirish qaysi menyu orqali amalga oshiriladi?',['Tools → Language','File → Save','Edit → Copy','Help → About'],'A'],
  ['Dasturni ishga tushirish uchun asboblar panelidagi qaysi tugma bosiladi?',['Stop','Pause','Run','Step'],'C'],
  ['Blok ichidagi matn yoki qiymatni tahrirlash uchun qanday amal bajariladi?',['Blokni bir marta bosib, kompyuterni qayta ishga tushirish','Blok ustida ikki marta bosib, tahrirlash oynasida o‘zgartirish va OK ni bosish','Faqat File menyusidan Save tanlash','Blokni boshqa sahifaga ko‘chirish'],'B'],
  ['Kitobda blokni nusxalash va joylashtirish uchun qaysi klaviatura tugmalari ko‘rsatilgan?',['Ctrl + C va Ctrl + V','Ctrl + S va Ctrl + P','Alt + Tab va Esc','Shift + Delete va Enter'],'A'],
  ['Blok-sxemadagi strelkalarning asosiy vazifasi nima?',['Bloklarning rangini ko‘rsatish','O‘zgaruvchilar turini belgilash','Dastur nomini ko‘rsatish','Amallarning bajarilish tartibi va oqimini ko‘rsatish'],'D'],
  ['Quyidagi dastur ketma-ketligida Declare String ism blokidan keyin ismni foydalanuvchiga so‘rash uchun qaysi blok ishlatiladi?',['Loop','Assign','Input','Comment'],'C'],
  ['Quyidagi ketma-ketlikda Input ism buyrug‘i nimani bajaradi?',['Ismni ekranga chiqaradi','Foydalanuvchi kiritgan qiymatni ism o‘zgaruvchisiga oladi','Ism o‘zgaruvchisini o‘chiradi','Dasturni tugatadi'],'B'],
  ['`Output "Assalomu alaykum, " & ism & "!"` buyrug‘i bajarilganda nima sodir bo‘ladi?',['Matn, ism o‘zgaruvchisidagi qiymat va undov belgisi birlashtirilib chiqariladi','Faqat ism so‘raladi','Ism o‘zgaruvchisi e’lon qilinadi','Dastur takrorlanadi'],'A'],
  ['Flowgorithm’da While, For va Do bloklari blok-sxemada qaysi shaklga mos keladi?',['Oval','Romb','Parallelogramm','Oltiburchak'],'D'],
  ['Kitobga ko‘ra Flowgorithm blok-sxemani qaysi dasturlash tillaridagi kodga aylantirib ko‘rsata oladi?',['Faqat HTML va CSS','Faqat SQL va PHP','Python, Java, C++ va JavaScript kabi tillar','Faqat Pascal'],'C'],
  ['Flowgorithm’da `Output Salom` deb, Salom so‘zini qo‘shtirnoqsiz yozish nima uchun xatoga olib kelishi mumkin?',['Output bloki faqat sonlarni qabul qilgani uchun','Salom qo‘shtirnoqsiz yozilganda matn emas, o‘zgaruvchi nomi sifatida talqin qilinishi mumkin','Output bloki faqat sikl ichida ishlagani uchun','Flowgorithm’da matn chiqarish mumkin bo‘lmagani uchun'],'B']
];
const flow60Questions = [
  ...flow60Data.slice(0,46).map((x,i) => { const [text,options,correct,extra = {}] = x; return mcq(`flow60-q${i+1}`,text,options,correct,extra); }),
  manual('flow60-q47','Quyidagi ifodada & belgisi qanday vazifani bajaradi? `Output "Siz " & ism & " yoshsiz"`',1),
  ...flow60Data.slice(46).map((x,i) => { const [text,options,correct,extra = {}] = x; return mcq(`flow60-q${i+48}`,text,options,correct,extra); })
];

const flow40Data = [
  ['Guruhda 28 nafar talaba bor. Talabalar sonini saqlash uchun qaysi ma’lumot turi mos?',['Real','String','Integer','Boolean'],'C'],
  ['Mahsulotning vazni 2.5 kg. Vaznni saqlash uchun qaysi tur mos?',['Real','Integer','Boolean','String'],'A'],
  ['Talabaning ismi, masalan, "Ali" qaysi turda saqlanadi?',['Integer','Real','Boolean','String'],'D'],
  ['Boolean o‘zgaruvchi qanday qiymatlarni qabul qiladi?',['Faqat butun sonlarni','True va False','Faqat matnlarni','Istalgan aralash qiymatlarni'],'B'],
  ['Real turi haqida qaysi fikr to‘g‘ri?',['Faqat kasr sonlarni saqlaydi','Faqat matn saqlaydi','Butun va kasr sonlarni saqlashi mumkin','Faqat True va False saqlaydi'],'C'],
  ['Telefon raqamini, masalan, "+998901234567" ko‘rinishida saqlash uchun qaysi tur ma’qul?',['String','Integer','Real','Boolean'],'A'],
  ['Talabaning yoshi 20. Uni saqlash uchun qaysi tur eng mos?',['String','Boolean','Array','Integer'],'D'],
  ['Quyidagilardan qaysi biri String qiymat?',['False','"False"','True','25'],'B'],
  ['Declare Real vazn buyrug‘i nimani anglatadi?',['vaznni ekranga chiqaradi','vaznni foydalanuvchidan so‘raydi','vazn nomli Real o‘zgaruvchi yaratadi','algoritmni tugatadi'],'C'],
  ['Declare String ism yozuvida "ism" nimani bildiradi?',['O‘zgaruvchining nomini','Ma’lumot turini','Kiritiladigan qiymatni','Algoritmning tugashini'],'A'],
  ['Flowgorithm’da Declare blokining vazifasi nima?',['Ma’lumotni ekranga chiqarish','O‘zgaruvchi yaratish','Foydalanuvchidan qiymat olish','Algoritmni ishga tushirish'],'B'],
  ['Input blokining vazifasi qaysi?',['Natijani chiqarish','O‘zgaruvchi turini tanlash','Algoritmni tugatish','Foydalanuvchidan ma’lumot qabul qilish'],'D'],
  ['Output bloki nima qiladi?',['Yangi Array yaratadi','Qiymatni avtomatik oshiradi','Ma’lumot yoki natijani ekranga chiqaradi','Shartni True qiladi'],'C'],
  ['Assignment blokining asosiy vazifasi nima?',['O‘zgaruvchiga qiymat berish yoki hisoblash natijasini saqlash','Dasturdan chiqish','Foydalanuvchidan matn so‘rash','Blok-sxemani chop etish'],'A'],
  ['Flowgorithm’da Main nimani bildiradi?',['Algoritmning tugash qismini','Algoritmning boshlanish qismini','Ma’lumot kiritish blokini','Shartning False tarmog‘ini'],'B'],
  ['Flowgorithm’da End nimani bildiradi?',['O‘zgaruvchi yaratishni','Ma’lumot kiritishni','Shartni tekshirishni','Algoritmning tugashini'],'D'],
  ['If blokining vazifasi nima?',['Bir nechta matnni saqlash','Array hajmini belgilash','Shartni tekshirib, natijaga qarab tarmoq tanlash','Faylni saqlash'],'C'],
  ['If sharti True natija bersa, qaysi tarmoq bajariladi?',['True tarmog‘i','False tarmog‘i','Main qayta boshlanadi','Hech qaysi tarmoq bajarilmaydi'],'A'],
  ['ball >= 60 shartida ball = 60 bo‘lsa, natija qanday?',['False','True','String','Real'],'B'],
  ['ball >= 60 shartida ball = 59 bo‘lsa, natija qanday?',['True','Integer','Array','False'],'D'],
  ['yosh < 16 shartida yosh = 16 bo‘lsa, natija qanday?',['True','Real','False','String'],'C'],
  ['son <= 5 shartida son = 5 bo‘lsa, natija qanday?',['True','False','Boolean turi emas','Xatolik'],'A'],
  ['son > 10 shartida son = 10 bo‘lsa, natija qanday?',['True','False','Array','String'],'B'],
  ['x > 7 shartida x = 9 bo‘lsa, natija qanday?',['False','0','9.7','True'],'D'],
  ['ball >= 85 AND davomat >= 80. ball = 90, davomat = 80. Natija qanday?',['False','Faqat String','True','Xatolik'],'C'],
  ['ball >= 85 AND davomat >= 80. ball = 90, davomat = 70. Natija qanday?',['False','True','90','70'],'A'],
  ['AND operatori qachon True natija beradi?',['Kamida bitta shart True bo‘lganda','Ikkala shart ham True bo‘lganda','Ikkala shart ham False bo‘lganda','Faqat birinchi shart tekshirilganda'],'B'],
  ['OR operatori qachon True natija beradi?',['Faqat ikkala shart False bo‘lsa','Faqat birinchi shart False bo‘lsa','Hech qachon','Kamida bitta shart True bo‘lsa'],'D'],
  ['Blok-sxemada If (qaror/shart) odatda qaysi shaklda ko‘rsatiladi?',['To‘g‘ri to‘rtburchak','Oval','Romb','Parallelogram'],'C'],
  ['If sharti False bo‘lsa, qaysi tarmoq bajariladi?',['False tarmog‘i','True tarmog‘i','Ikkala tarmoq birga','End bloki o‘chadi'],'A'],
  ['Array (massiv) nima uchun ishlatiladi?',['Faqat bitta matn yozish uchun','Bir nom ostida bir nechta qiymatni tartibli saqlash uchun','Shartni tekshirish uchun','Algoritmni tugatish uchun'],'B'],
  ['Array Size = 5 bo‘lsa, massivda nechta element bo‘ladi?',['4 ta','6 ta','10 ta','5 ta'],'D'],
  ['Flowgorithm Array indekslari qaysi sondan boshlanadi?',['1 dan','2 dan','0 dan','5 dan'],'C'],
  ['Array Size = 5 bo‘lsa, oxirgi element indeksi nechchi?',['4','5','6','3'],'A'],
  ['ballar[2] qaysi elementga murojaat qiladi?',['Birinchi elementga','Uchinchi elementga','Ikkinchi elementga','Beshinchi elementga'],'B'],
  ['Declare Integer Array ballar[5] yozuvi nimani anglatadi?',['ballar nomli bitta String yaratish','5 ta Real sonni ekranga chiqarish','Array ichiga avtomatik 5 qiymatini yozish','5 ta butun son saqlaydigan ballar nomli massiv yaratish'],'D'],
  ['Assignment oynasida ball[0] ga 44 berish uchun qaysi sozlama to‘g‘ri?',['Variable: 44; Expression: ball[0]','Variable: ball; Expression: 0,44','Variable: ball[0]; Expression: 44','Variable: ball(0); Expression: 44'],'C'],
  ['Talabalar ismlarini bitta massivda saqlash uchun qaysi tur mos?',['String Array','Integer Array','Real Array','Faqat Boolean'],'A'],
  ['Bir haftalik haroratlarni [22.5, 24.0, 21.8] ko‘rinishida saqlash uchun qaysi massiv mos?',['Integer Array','Real Array','String Array','Boolean Array'],'B'],
  ['Talabalarning darsga kelgan-kelmagan holatini bir massivda saqlash uchun qaysi tur mos?',['Real Array','Integer Array','String Array','Boolean Array'],'D']
];
const flow40Questions = flow40Data.map((x, i) => mcq(`flow40-q${i+1}`, x[0], x[1], x[2]));

export const QUIZZES = [
  { id:'computer-foundation', title:'Computer Foundation — jamoaviy bellashuv', short:'Computer Foundation', description:'Quick Quiz, True/False, Find the Pair, vaziyatli va amaliy topshiriqlar.', points:50, questions:foundationQuestions, sections:[
    {title:'1-bosqich · Quick Quiz',range:'1–10',type:'mcq'},
    {title:'2-bosqich · True or False',range:'11–18',type:'tf'},
    {title:'3-bosqich · Find the Pair',range:'19–26',type:'matching'},
    {title:'4-bosqich · Final Battle',range:'27–29',type:'manual'},
    {title:'5-bosqich · Practical Challenge',range:'30–32',type:'manual'}
  ]},
  { id:'it-review', title:'IT fanlari bo‘yicha takrorlash testi', short:'IT takrorlash', description:'Kompyuter, operatsion tizim, internet, axborot, xavfsizlik, HTML/CSS, Git/GitHub, bulutli xizmatlar va zamonaviy IT.', points:49, questions:itQuestions, sections:[
    {title:'A1–A3 · Multiple-choice',range:'1–15',type:'mcq'},
    {title:'B · To‘g‘ri / noto‘g‘ri',range:'16–20',type:'tf'},
    {title:'C · Bo‘sh joyni to‘ldirish',range:'21–25',type:'fill'},
    {title:'D · Moslashtirish',range:'26–33',type:'matching'},
    {title:'E · Hayotiy vaziyatlar',range:'34–38',type:'manual'},
    {title:'F · Amaliy topshiriqlar',range:'39–41',type:'manual'}
  ]},
  { id:'flowgorithm-60', title:'Flowgorithm va algoritm — 60 ta test', short:'Flowgorithm · 60', description:'Beginner, Middle va Hard. Blok-sxema savollarida kitobdagi rasmlar ham beriladi.', points:60, questions:flow60Questions, sections:[
    {title:'Beginner',range:'1–20',type:'mcq'},
    {title:'Middle',range:'21–40',type:'mcq'},
    {title:'Hard',range:'41–60',type:'mcq'}
  ]},
  { id:'flowgorithm-40', title:'Flowgorithm — 40 ta test', short:'Flowgorithm · 40', description:'Integer, Real, String, Boolean, bloklar, IF, AND/OR va Array.', points:40, questions:flow40Questions, sections:[
    {title:'A · O‘zgaruvchilar va ma’lumot turlari',range:'1–10',type:'mcq'},
    {title:'B · Flowgorithm bloklari',range:'11–16',type:'mcq'},
    {title:'C · IF va shartlar',range:'17–30',type:'mcq'},
    {title:'D · Array (massiv)',range:'31–40',type:'mcq'}
  ]}
];

export function getQuestionIndex(quiz, questionId) {
  return quiz.questions.findIndex(q => q.id === questionId);
}
