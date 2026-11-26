/* =========================================================
   ROTAX LOJİSTİK — script.js
   Bu dosya, GERÇEK bir GPS cihazı yerine SİMÜLE EDİLMİŞ konum
   verisiyle çalışır. Yani gösterim/demo amaçlıdır: her kamyon
   başlangıç ve bitiş koordinatları arasında matematiksel olarak
   ilerletilir. Gerçek bir sistemde bu veriler GPS vericilerinden
   bir API/veritabanı üzerinden gelir (örn. her 5 saniyede bir
   PHP + MySQL sorgusu ile).
   ========================================================= */

// 1) FİLO VERİSİ ------------------------------------------------
// Her kamyon: id, plaka, sürücü, rota (başlangıç/bitiş koordinat),
// durum (yolda / durakta / gecikme) ve ilerleme yüzdesi (progress).
const filo = [
  {
    id: "TR-4471",
    plaka: "34 ABC 471",
    surucu: "Mehmet Yılmaz",
    musteri: "Migros Depo - Ankara",
    baslangic: [41.0082, 28.9784], // İstanbul
    bitis: [39.9334, 32.8597],     // Ankara
    durum: "yolda",
    progress: 0.32,
    hiz: 84
  },
  {
    id: "TR-2210",
    plaka: "35 XYZ 210",
    surucu: "Ayşe Kara",
    musteri: "BİM Merkez Depo",
    baslangic: [38.4237, 27.1428], // İzmir
    bitis: [40.1826, 29.0665],     // Bursa
    durum: "yolda",
    progress: 0.61,
    hiz: 76
  },
  {
    id: "TR-5589",
    plaka: "07 DEF 589",
    surucu: "Hakan Şen",
    musteri: "Konya Sanayi Sitesi",
    baslangic: [36.8969, 30.7133], // Antalya
    bitis: [37.8746, 32.4932],     // Konya
    durum: "gecikme",
    progress: 0.18,
    hiz: 41
  },
  {
    id: "TR-3341",
    plaka: "16 GHI 341",
    surucu: "Elif Demir",
    musteri: "Bursa Organize Sanayi",
    baslangic: [41.0082, 28.9784], // İstanbul
    bitis: [38.4237, 27.1428],     // İzmir
    durum: "durakta",
    progress: 0.5,
    hiz: 0
  },
  {
    id: "TR-6602",
    plaka: "38 JKL 602",
    surucu: "Burak Aydın",
    musteri: "Kayseri Toptancılar",
    baslangic: [39.9334, 32.8597], // Ankara
    bitis: [38.7312, 35.4787],     // Kayseri
    durum: "yolda",
    progress: 0.08,
    hiz: 92
  }
];

let secilenId = null;
const markers = {}; // her kamyon için Leaflet marker referansı

// 2) HARİTAYI OLUŞTUR --------------------------------------------
const map = L.map("map", { zoomControl: true }).setView([39.2, 31.0], 6.4);

// Koyu temaya uygun harita katmanı (CartoDB Dark - ücretsiz, key gerekmez)
L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  { attribution: "© OpenStreetMap, © CARTO", maxZoom: 19 }
).addTo(map);

// 3) YARDIMCI FONKSİYONLAR ----------------------------------------

// İki koordinat arasında doğrusal (lineer) interpolasyon.
// t = 0 → başlangıç noktası, t = 1 → bitiş noktası
function konumHesapla(baslangic, bitis, t) {
  const lat = baslangic[0] + (bitis[0] - baslangic[0]) * t;
  const lng = baslangic[1] + (bitis[1] - baslangic[1]) * t;
  return [lat, lng];
}

// Kamyon ikonu: turuncu, nabız gibi atan özel bir DivIcon
function truckIcon(durum) {
  const renk = durum === "gecikme" ? "#FF5C5C" : durum === "durakta" ? "#5C7089" : "#FF7A1A";
  return L.divIcon({
    className: "",
    html: `<div style="
        width:26px;height:26px;border-radius:50%;
        background:${renk};display:flex;align-items:center;justify-content:center;
        box-shadow:0 0 0 6px ${renk}33;font-size:13px;">🚚</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13]
  });
}

// 4) ROTALARI VE MARKERLARI HARİTAYA ÇİZ ---------------------------
filo.forEach((kamyon) => {
  // Rota çizgisi (kesikli çizgi)
  L.polyline([kamyon.baslangic, kamyon.bitis], {
    color: "#5C7089",
    weight: 2,
    dashArray: "6 8",
    opacity: 0.6
  }).addTo(map);

  // Başlangıç / bitiş noktaları
  L.circleMarker(kamyon.baslangic, { radius: 4, color: "#F4F5F7" }).addTo(map);
  L.circleMarker(kamyon.bitis, { radius: 4, color: "#3FCB8C" }).addTo(map);

  // Kamyonun kendisi (mevcut konumu)
  const konum = konumHesapla(kamyon.baslangic, kamyon.bitis, kamyon.progress);
  const marker = L.marker(konum, { icon: truckIcon(kamyon.durum) })
    .addTo(map)
    .bindPopup(`<b>${kamyon.plaka}</b><br>${kamyon.surucu}<br>→ ${kamyon.musteri}`);

  markers[kamyon.id] = marker;
});

// 5) SAĞ PANELDEKİ ARAÇ LİSTESİNİ ÇİZ --------------------------------
function listeyiCiz() {
  const kutu = document.getElementById("truckList");
  kutu.innerHTML = "";

  filo.forEach((kamyon) => {
    const div = document.createElement("div");
    div.className = "truck-item" + (kamyon.id === secilenId ? " selected" : "");
    div.innerHTML = `
      <div class="truck-item-top">
        <b>${kamyon.plaka}</b>
        <span class="status-pill ${kamyon.durum}">${etiket(kamyon.durum)}</span>
      </div>
      <div class="meta">
        <span>${kamyon.surucu}</span>
        <span>${kamyon.hiz} km/s</span>
      </div>
      <div class="meta" style="margin-top:4px;">
        <span>→ ${kamyon.musteri}</span>
        <span>%${Math.round(kamyon.progress * 100)}</span>
      </div>
    `;
    // Bir araca tıklayınca haritayı o araca odakla
    div.addEventListener("click", () => {
      secilenId = kamyon.id;
      const konum = konumHesapla(kamyon.baslangic, kamyon.bitis, kamyon.progress);
      map.flyTo(konum, 8, { duration: 0.8 });
      markers[kamyon.id].openPopup();
      listeyiCiz();
    });
    kutu.appendChild(div);
  });
}

function etiket(durum) {
  if (durum === "yolda") return "YOLDA";
  if (durum === "durakta") return "DURAKTA";
  return "GECİKME";
}

// 6) ÜST KPI KUTULARINI GÜNCELLE -------------------------------------
function kpiGuncelle() {
  const yolda = filo.filter((k) => k.durum === "yolda").length;
  const durakta = filo.filter((k) => k.durum === "durakta").length;
  const gecikme = filo.filter((k) => k.durum === "gecikme").length;
  const ortHiz = Math.round(filo.reduce((t, k) => t + k.hiz, 0) / filo.length);

  document.getElementById("kpiYolda").textContent = yolda;
  document.getElementById("kpiDurak").textContent = durakta;
  document.getElementById("kpiGecikme").textContent = gecikme;
  document.getElementById("kpiHiz").textContent = ortHiz + " km/s";
}

// 7) SİMÜLASYON DÖNGÜSÜ ------------------------------------------------
// Gerçek hayatta bu adım "setInterval" yerine bir API'ye (örn. her 5
// saniyede fetch('/api/konumlar.php')) bağlanır. Burada demo amaçlı
// kamyonları rotaları üzerinde otomatik ilerletiyoruz.
function simulasyonAdimi() {
  filo.forEach((kamyon) => {
    if (kamyon.durum === "durakta") return; // duraktaki araç hareket etmez

    const hizFaktoru = kamyon.durum === "gecikme" ? 0.0015 : 0.004;
    kamyon.progress += hizFaktoru;

    if (kamyon.progress >= 1) {
      kamyon.progress = 0; // rota bitince demo amaçlı başa sar
    }

    const yeniKonum = konumHesapla(kamyon.baslangic, kamyon.bitis, kamyon.progress);
    markers[kamyon.id].setLatLng(yeniKonum);
  });

  listeyiCiz();
  kpiGuncelle();
}

// İlk çizim + her 1.2 saniyede bir güncelle
listeyiCiz();
kpiGuncelle();
setInterval(simulasyonAdimi, 1200);
