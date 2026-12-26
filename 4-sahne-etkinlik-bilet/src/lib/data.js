// Uygulamanın hazır verisi. Bu dosyayı olduğu gibi kopyalayın.
// Tarihler ekrana doğrudan yazılsın diye hazır metin olarak duruyor.

const img = (id) => `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

export const CATEGORIES = ["Tümü", "Konser", "Stand-up", "Tiyatro", "Caz", "Klasik", "Elektronik"];

// Salon planı: 8 sıra (A-H), her sırada 10 koltuk. Sıranın harfi bölgeyi belirler.
export const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
export const SEATS_PER_ROW = 10;
export const MAX_SEATS = 6;

// dot: açıklamadaki renk, seat: plandaki boş koltuğun rengi
export const ZONES = [
  { key: "vip", label: "VIP", rows: "AB", dot: "bg-vip", seat: "bg-vip/70" },
  { key: "k1", label: "1. Kategori", rows: "CDE", dot: "bg-k1", seat: "bg-k1/70" },
  { key: "k2", label: "2. Kategori", rows: "FGH", dot: "bg-k2", seat: "bg-k2/70" },
];

// "C7" -> 1. Kategori bölgesi
export const zoneOf = (seat) => ZONES.find((zone) => zone.rows.includes(seat[0]));

// 1250 -> "₺1.250"
export const tl = (price) => "₺" + price.toLocaleString("tr-TR");

export const EVENTS = [
  {
    id: "mahmut-orhan",
    title: "Mahmut Orhan",
    subtitle: "Uzun DJ Set",
    category: "Elektronik",
    venue: "Zorlu PSM Turkcell Sahnesi",
    district: "Beşiktaş",
    section: "Şubat",
    day: "20",
    month: "ŞUB",
    date: "20 Şubat Cumartesi",
    time: "23:00",
    image: img("1541126274323-dbac58d14741"),
    featured: true,
    price: { vip: 2400, k1: 1600, k2: 950 },
    about:
      "Deep house'un dünyaca tanınan ismi, uzun bir setle İstanbul'da. Kapılar 22:00'de açılır, set sabaha kadar sürer.",
    sold: ["A4", "A5", "A6", "B5", "C3", "C4", "D8", "E1", "E2", "F5", "F6", "G9"],
  },
  {
    id: "kerem-gorsev",
    title: "Kerem Görsev Trio",
    subtitle: "Caz Gecesi",
    category: "Caz",
    venue: "Nardis Jazz Club",
    district: "Galata",
    section: "Şubat",
    day: "24",
    month: "ŞUB",
    date: "24 Şubat Çarşamba",
    time: "21:30",
    image: img("1503853585905-d53f628e46ac"),
    price: { vip: 1800, k1: 1200, k2: 800 },
    about:
      "Türk cazının usta piyanisti, trio formasyonuyla kendi bestelerini ve standartları yorumluyor. Küçük salon, sıcak bir gece.",
    sold: ["A1", "A2", "B7", "B8", "C5", "D5", "D6", "H1", "H2", "H3"],
  },
  {
    id: "duman",
    title: "Duman",
    subtitle: "Arena Konseri",
    category: "Konser",
    venue: "Volkswagen Arena",
    district: "Maslak",
    section: "Mart",
    day: "13",
    month: "MAR",
    date: "13 Mart Cumartesi",
    time: "21:00",
    image: img("1565035010268-a3816f98589a"),
    featured: true,
    price: { vip: 3200, k1: 2100, k2: 1350 },
    about:
      "Türk rock'ının en sevilen gruplarından Duman, büyük arena konserinde eski ve yeni şarkılarıyla sahnede.",
    sold: [
      "A3",
      "A4",
      "A5",
      "A6",
      "A7",
      "B4",
      "B5",
      "B6",
      "C1",
      "C2",
      "D9",
      "D10",
      "E5",
      "E6",
      "G3",
      "G4",
      "H8",
    ],
  },
  {
    id: "cem-yilmaz",
    title: "Cem Yılmaz",
    subtitle: "Stand-up Gösterisi",
    category: "Stand-up",
    venue: "Bostancı Gösteri Merkezi",
    district: "Kadıköy",
    section: "Mart",
    day: "19",
    month: "MAR",
    date: "19 Mart Cuma",
    time: "20:30",
    image: img("1683304554869-8a871c913096"),
    price: { vip: 2800, k1: 1900, k2: 1200 },
    about:
      "Türkiye'nin en çok izlenen stand-up ustası yeni gösterisiyle sahnede. Gösteri yaklaşık 2 saat sürer, ara yoktur.",
    sold: ["A1", "A2", "A3", "A8", "A9", "A10", "B1", "B2", "B9", "B10", "C5", "C6", "F1", "F10"],
  },
  {
    id: "kral-lear",
    title: "Kral Lear",
    subtitle: "Haluk Bilginer",
    category: "Tiyatro",
    venue: "Zorlu PSM Ana Tiyatro",
    district: "Beşiktaş",
    section: "Mart",
    day: "27",
    month: "MAR",
    date: "27 Mart Cumartesi",
    time: "20:00",
    image: img("1565798846807-2af22c843402"),
    price: { vip: 2200, k1: 1500, k2: 900 },
    about:
      "Shakespeare'in büyük tragedyası, Haluk Bilginer'in yorumuyla. Oyun iki perdedir, 15 dakika ara verilir.",
    sold: ["A5", "A6", "B3", "B4", "C7", "C8", "D1", "E9", "E10", "G5"],
  },
  {
    id: "borusan-filarmoni",
    title: "Borusan İstanbul Filarmoni",
    subtitle: "Beethoven 9. Senfoni",
    category: "Klasik",
    venue: "Lütfi Kırdar Kongre Merkezi",
    district: "Harbiye",
    section: "Nisan",
    day: "9",
    month: "NİS",
    date: "9 Nisan Cuma",
    time: "20:00",
    image: img("1572372708078-2462e8caa81b"),
    price: { vip: 1900, k1: 1300, k2: 750 },
    about:
      "Orkestra ve koro, Beethoven'ın son senfonisini 'Neşeye Övgü' finaliyle seslendiriyor. Konser yaklaşık 70 dakikadır.",
    sold: ["A1", "A10", "B5", "B6", "C2", "C3", "D7", "F4", "F5", "F6", "H9", "H10"],
  },
  {
    id: "mor-ve-otesi",
    title: "Mor ve Ötesi",
    subtitle: "Arena Gecesi",
    category: "Konser",
    venue: "Ülker Sports Arena",
    district: "Ataşehir",
    section: "Nisan",
    day: "17",
    month: "NİS",
    date: "17 Nisan Cumartesi",
    time: "21:00",
    image: img("1563841930606-67e2bce48b78"),
    featured: true,
    price: { vip: 2600, k1: 1700, k2: 1100 },
    about:
      "Grubun klasikleşmiş albümlerinden şarkılarla dolu, kalabalık bir arena gecesi. Konser öncesi açılışı sürpriz bir grup yapıyor.",
    sold: ["A2", "A3", "B6", "B7", "B8", "C4", "D4", "D5", "E8", "F2", "G7", "G8", "H5"],
  },
  {
    id: "mabel-matiz",
    title: "Mabel Matiz",
    subtitle: "Bahar Konseri",
    category: "Konser",
    venue: "AKM Türk Telekom Opera Salonu",
    district: "Taksim",
    section: "Mayıs",
    day: "8",
    month: "MAY",
    date: "8 Mayıs Cumartesi",
    time: "21:00",
    image: img("1619229725920-ac8b63b0631a"),
    price: { vip: 2500, k1: 1650, k2: 1000 },
    about:
      "Pop müziğin en özgün seslerinden Mabel Matiz, yaylı grubu eşliğinde özel düzenlemelerle AKM sahnesinde.",
    sold: ["A5", "A6", "B1", "C9", "C10", "D2", "D3", "E4", "G1", "G2"],
  },
];
