// Search and social previews use more detail than compact navigation labels.
type Snippet = { title?: string; description?: string };
export const snippets: Partial<Record<string, Snippet>> = {
  "/en/days": {
    "title": "Days Between Dates Calculator – Include or Exclude the Start Date",
    "description": "Calculate the number of days between two dates. Include the start date to count calendar days, or exclude it to measure elapsed time."
  },
  "/en/compound": {
    "title": "Compound Interest Calculator with Monthly Contributions",
    "description": "Estimate how your savings could grow over time. Enter a starting balance, monthly contribution and annual return to compare different saving plans."
  },
  "/en/unit-converter": {
    "title": "Unit Converter for Length, Weight, Area and Temperature",
    "description": "Convert length, mass, area, volume, temperature and digital storage. Choose your units to convert inches to centimeters or Fahrenheit to Celsius."
  },
  "/en/age": {
    "title": "Age Calculator – Age in Years and Days Since Birth",
    "description": "Enter your date of birth to see your age in full years and the total number of days since you were born. Both results use today’s date in your local time zone."
  },
  "/ja/days": {
    "title": "日数計算機｜開始日を含む・含まない場合の日数を比較"
  },
  "/ja/unit-converter": {
    "title": "単位換算ツール｜長さ・重さ・面積・温度の変換"
  },
  "/ja/age": {
    "title": "満年齢計算機｜生年月日から今日までの経過日数を計算",
    "description": "生年月日を入力すると、今日時点の満年齢と生まれてからの経過日数がわかります。今年の誕生日を迎えたかどうかで満年齢が変わる仕組みや、うるう年を含む日数の数え方も例で確認できます。"
  },
  "/zh-hans/discount": {
    "title": "叠加折扣计算器｜计算折上折后的实付金额和实际折扣率"
  },
  "/zh-hans/unit-converter": {
    "title": "单位换算器｜长度、面积、重量、温度与存储容量换算"
  },
  "/zh-hans/age": {
    "title": "周岁计算器｜按出生日期计算当前年龄和出生天数",
    "description": "输入出生日期，按当地今天的日期计算已满周岁和出生至今的总天数。通过生日前后的例子，了解为什么不能只用年份相减，以及闰日如何影响实际经过的天数。"
  },
  "/es/days": {
    "description": "Calcula los días entre dos fechas. Incluye el primer día para contar ambas fechas o exclúyelo para saber cuántos días han transcurrido."
  },
  "/fr/days": {
    "description": "Calculez le nombre de jours entre deux dates. Incluez le premier jour pour compter les deux dates ou excluez-le pour mesurer le temps écoulé."
  },
  "/en/guides/stacked-discounts": {
    "title": "How to Calculate Stacked Discounts with Two Coupons"
  },
  "/zh-hans/guides/stacked-discounts": {
    "title": "折上折怎么算？两次折扣的计算方法与实付金额示例"
  }
};

export const guideDescriptions: Partial<Record<string, string>> = {
  "es": "Aprende a calcular descuentos sucesivos, intereses compuestos y días entre fechas con fórmulas, ejemplos paso a paso y enlaces a las calculadoras.",
  "pt-br": "Veja como calcular descontos sucessivos, juros compostos e dias entre datas com fórmulas, exemplos passo a passo e links para as calculadoras.",
  "id": "Pelajari cara menghitung diskon bertingkat, bunga majemuk, dan selisih hari antara dua tanggal dengan rumus dan contoh langkah demi langkah.",
  "hi": "उदाहरण और सूत्रों की मदद से जानें कि लगातार दो छूट, चक्रवृद्धि ब्याज और दो तारीखों के बीच दिनों की गणना कैसे करें।",
  "fr": "Apprenez à calculer des remises successives, des intérêts composés et le nombre de jours entre deux dates à partir de formules et d’exemples détaillés.",
  "ar": "تعرّف على طريقة حساب الخصومات المتتالية والفائدة المركبة وعدد الأيام بين تاريخين من خلال شرح المعادلات وأمثلة خطوة بخطوة.",
  "bn": "সূত্র ও ধাপে ধাপে উদাহরণ দিয়ে শিখুন কীভাবে পরপর দুটি ছাড়, চক্রবৃদ্ধি সুদ এবং দুটি তারিখের মধ্যে দিনের সংখ্যা হিসাব করতে হয়।",
  "ur": "فارمولوں اور مرحلہ وار مثالوں سے جانیں کہ یکے بعد دیگرے دو رعایتوں، مرکب سود اور دو تاریخوں کے درمیان دنوں کا حساب کیسے لگائیں۔",
  "vi": "Tìm hiểu cách tính giảm giá liên tiếp, lãi kép và số ngày giữa hai mốc thời gian qua công thức và ví dụ minh họa từng bước."
};
