import type { IntlLocale } from "./international";

// Each example highlights an edge case in the calculation above it.
export const resultTips: Record<
  IntlLocale,
  Record<"days" | "age" | "unit-converter" | "stock-average", string>
> = {
  en: {
    days: "A stay from Friday to Sunday takes two nights. Count the first day too for a three-day event. Reversing the dates makes the day count negative.",
    age: "A birthday changes the year count, not the length of a year. From 1 March 2023 to 1 March 2024, one year spans 366 days.",
    "unit-converter":
      "A square 3 m on each side covers 9 m². Convert the area to 90,000 cm², not the side length to 300 cm.",
    "stock-average":
      "One share at 100 and nine at 50 cost 550 in total. Divide by ten shares to get 55, not the unweighted average of 75.",
  },
  ja: {
    days: "金曜に到着して日曜に帰る旅行は2泊です。イベントの開催日数なら初日を含めて3日です。日付を逆にすると日数は負になります。",
    age: "2023年3月1日から2024年3月1日までは満1年ですが、うるう日を含むため366日です。",
    "unit-converter":
      "一辺3 mの正方形の面積は9 m²です。辺を300 cmに換算すると、面積は90,000 cm²になります。",
    "stock-average":
      "100円で1株、50円で9株を買うと合計550円です。10株で割ると平均取得単価は75円ではなく55円です。",
  },
  "zh-hans": {
    days: "周五入住，周日退房，共住两晚。如果统计活动天数，计入首日则共三天。交换起止日期后，天数为负数。",
    age: "从2023年3月1日到2024年3月1日正好满一周岁，但因为经过闰日，实际相隔366天。",
    "unit-converter":
      "边长3米的正方形面积为9平方米。边长换算成300厘米后，面积为90000平方厘米。",
    "stock-average":
      "以100元买入1股，再以50元买入9股，总成本为550元。除以10股，均价为55元，而非75元。",
  },
  es: {
    days: "De viernes a domingo hay dos noches. Para un evento de tres días, incluye el viernes. Si inviertes las fechas, el número de días será negativo.",
    age: "Del 1 de marzo de 2023 al 1 de marzo de 2024 se cumple un año, pero transcurren 366 días porque se incluye el 29 de febrero.",
    "unit-converter":
      "Un cuadrado de 3 m de lado ocupa 9 m². Como cada lado mide 300 cm, el área es de 90 000 cm².",
    "stock-average":
      "Una acción a 100 y nueve a 50 cuestan 550 en total. Al dividir entre diez acciones, el coste medio es 55, no 75.",
  },
  "pt-br": {
    days: "De sexta a domingo são duas diárias. Para um evento de três dias, inclua a sexta. Inverter as datas deixa a contagem de dias negativa.",
    age: "De 1º de março de 2023 a 1º de março de 2024 passa um ano completo, com 366 dias por causa de 29 de fevereiro.",
    "unit-converter":
      "Um quadrado de 3 m de lado tem 9 m². Cada lado mede 300 cm, portanto a área é de 90.000 cm².",
    "stock-average":
      "Uma ação a R$ 100 e nove a R$ 50 custam R$ 550. Dividindo pelas dez ações, o preço médio é R$ 55, e não R$ 75.",
  },
  fr: {
    days: "Du vendredi au dimanche, comptez deux nuits à l’hôtel. Pour un festival de trois jours, incluez le vendredi. Inverser les dates donne un nombre de jours négatif.",
    age: "Du 1er mars 2023 au 1er mars 2024, on gagne un an, mais 366 jours se sont écoulés puisque la période inclut le 29 février.",
    "unit-converter":
      "Un carré de 3 m de côté couvre 9 m². Chaque côté mesure 300 cm, ce qui donne une surface de 90 000 cm².",
    "stock-average":
      "Une action à 100 € et neuf à 50 € coûtent 550 € au total. En divisant par dix titres, on obtient 55 € par action et non 75 €.",
  },
  id: {
    days: "Menginap dari Jumat hingga Minggu berarti dua malam. Untuk acara tiga hari, sertakan Jumat. Jika tanggal dibalik, jumlah hari menjadi negatif.",
    age: "Dari 1 Maret 2023 hingga 1 Maret 2024 usia bertambah satu tahun, tetapi ada 366 hari karena melewati 29 Februari.",
    "unit-converter":
      "Persegi dengan sisi 3 m memiliki luas 9 m². Setiap sisi panjangnya 300 cm sehingga luasnya 90.000 cm².",
    "stock-average":
      "Satu saham seharga 100 dan sembilan seharga 50 berjumlah 550. Bagi dengan sepuluh saham untuk memperoleh harga rata-rata 55, bukan 75.",
  },
  hi: {
    days: "शुक्रवार से रविवार तक होटल में दो रातें होती हैं। तीन दिन के आयोजन के लिए शुक्रवार को भी गिनें। तारीखें उलटने पर दिनों की संख्या ऋणात्मक होगी।",
    age: "1 मार्च 2023 से 1 मार्च 2024 तक उम्र एक साल बढ़ती है। बीच में 29 फ़रवरी आने से 366 दिन बीतते हैं।",
    "unit-converter":
      "3 मीटर भुजा वाले वर्ग का क्षेत्रफल 9 वर्ग मीटर है। हर भुजा 300 सेमी है, इसलिए क्षेत्रफल 90,000 वर्ग सेमी है।",
    "stock-average":
      "100 रुपये में एक शेयर और 50 रुपये प्रति शेयर पर नौ शेयर लेने से कुल लागत 550 रुपये है। दस से भाग देने पर औसत 55 रुपये है, 75 नहीं।",
  },
  ar: {
    days: "الإقامة من الجمعة إلى الأحد ليلتان. لحساب أيام فعالية مدتها ثلاثة أيام، احسب الجمعة أيضًا. عكس التاريخين يعطي عدد أيام سالبًا.",
    age: "من 1 مارس 2023 إلى 1 مارس 2024 يزداد العمر سنة كاملة، لكن المدة 366 يومًا لمرورها بيوم 29 فبراير.",
    "unit-converter":
      "مساحة مربع طول ضلعه 3 أمتار هي 9 أمتار مربعة. طول كل ضلع 300 سم، فتكون المساحة 90 ألف سم².",
    "stock-average":
      "شراء سهم بسعر 100 وتسعة أسهم بسعر 50 لكل سهم يكلف 550. بقسمة المبلغ على عشرة أسهم يكون المتوسط 55 وليس 75.",
  },
  bn: {
    days: "শুক্রবার থেকে রবিবার হোটেলে থাকলে দুই রাত হয়। তিন দিনের অনুষ্ঠান গুনতে শুক্রবারও ধরুন। তারিখ উল্টালে দিনের সংখ্যা ঋণাত্মক হবে।",
    age: "১ মার্চ ২০২৩ থেকে ১ মার্চ ২০২৪ পর্যন্ত বয়স এক বছর বাড়ে। এর মধ্যে ২৯ ফেব্রুয়ারি থাকায় মোট ৩৬৬ দিন কাটে।",
    "unit-converter":
      "৩ মিটার বাহুর বর্গের ক্ষেত্রফল ৯ বর্গমিটার। প্রতিটি বাহু ৩০০ সেমি, তাই ক্ষেত্রফল ৯০,০০০ বর্গসেমি।",
    "stock-average":
      "১০০ টাকায় একটি আর ৫০ টাকা দরে নয়টি শেয়ারের মোট দাম ৫৫০ টাকা। দশ দিয়ে ভাগ করলে গড় দাম ৫৫ টাকা, ৭৫ নয়।",
  },
  ur: {
    days: "جمعہ سے اتوار تک ہوٹل میں دو راتیں بنتی ہیں۔ تین دن کی تقریب کے لیے جمعہ بھی شمار کریں۔ تاریخیں الٹنے سے دنوں کی تعداد منفی ہو گی۔",
    age: "یکم مارچ 2023 سے یکم مارچ 2024 تک عمر ایک سال بڑھتی ہے مگر 29 فروری کی وجہ سے 366 دن گزرتے ہیں۔",
    "unit-converter":
      "3 میٹر ضلع والے مربع کا رقبہ 9 مربع میٹر ہے۔ ہر ضلع 300 سینٹی میٹر ہے، اس لیے رقبہ 90 ہزار مربع سینٹی میٹر ہے۔",
    "stock-average":
      "100 روپے کا ایک شیئر اور 50 روپے فی شیئر کے حساب سے نو شیئر کل 550 روپے کے ہیں۔ دس سے تقسیم کرنے پر اوسط 55 روپے ہے، 75 نہیں۔",
  },
  vi: {
    days: "Ở khách sạn từ thứ Sáu đến Chủ nhật là hai đêm. Để tính ba ngày sự kiện, hãy tính cả thứ Sáu. Đảo hai ngày sẽ cho số ngày âm.",
    age: "Từ 1 tháng 3 năm 2023 đến 1 tháng 3 năm 2024 là tròn một năm nhưng có 366 ngày vì có ngày 29 tháng 2.",
    "unit-converter":
      "Hình vuông cạnh 3 m có diện tích 9 m². Mỗi cạnh dài 300 cm nên diện tích là 90.000 cm².",
    "stock-average":
      "Mua một cổ phiếu giá 100 và chín cổ phiếu giá 50 mỗi cổ phiếu hết 550. Chia cho mười cổ phiếu, giá trung bình là 55, không phải 75.",
  },
};
