import React, { useMemo, useState } from "react";

const TOPICS = [
  {
    id: "modes",
    title: "Mode pertempuran",
    subtitle: "Tujuan objektif dan variasi format",
    source: "Mode pertempuran",
    url: "https://en.tankiwiki.com/Battle_Modes",
    summary:
      "Mode menentukan sasaran utama tim: menguasai area, mengantar objektif, atau mengalahkan lawan. Matchmaking memilih mode dan peta, sedangkan PRO Battle memberi kendali lebih besar kepada pembuat ruang.",
    facts: [
      ["Kontrol area", "CP memberi nilai selama tim menguasai titik. SGE mengaktifkan titik secara bergiliran dan perebutan terhenti saat lawan mendekat."],
      ["Pertempuran tim", "TDM berfokus pada jumlah penghancuran; CTF meminta tim merebut bendera lawan sambil menjaga benderanya sendiri."],
      ["Mode objektif", "ASL menggabungkan serangan dan pertahanan basis, sementara RGB berpusat pada membawa bola ke area lawan."],
      ["Variasi lain", "Arsip juga mencatat DM, Solo/Team Juggernaut, Arms Race, serta mode khusus yang tersedia pada event tertentu."],
    ],
  },
  {
    id: "damage",
    title: "Kerusakan & pemulihan",
    subtitle: "Jenis serangan, peluang kritis, dan faktor pelindung",
    source: "Kerusakan",
    url: "https://en.tankiwiki.com/Damage",
    summary:
      "Kerusakan akhir dipengaruhi statistik turret, jarak, area ledakan, augment, supply, drone, modul, dan efek status. Karena beberapa pengali diterapkan dengan cara berbeda, angka dasar tidak selalu sama dengan HP yang hilang.",
    facts: [
      ["Kerusakan normal", "Nilai dasarnya mengikuti turret dan modifikasinya; jarak, modul, serta peningkatan serangan dapat mengubah hasil."],
      ["Kerusakan kritis", "Serangan kritis biasanya lebih kuat dan dapat mengabaikan pengurangan jarak. Peluangnya dapat terkumpul dari serangan normal, bergantung pada senjata."],
      ["Kerusakan Chaos", "Jenis khusus ini tidak dipengaruhi modul perlindungan atau supply menurut arsip."],
      ["Pemulihan", "HP dapat dipulihkan melalui Repair Kit, Isida, drone Mechanic, augment, atau Overdrive tertentu."],
    ],
  },
  {
    id: "maps",
    title: "Peta & arena",
    subtitle: "Skala, tema visual, kapasitas, dan mode",
    source: "Peta",
    url: "https://en.tankiwiki.com/Maps",
    summary:
      "Setiap peta memiliki ukuran, kapasitas pemain, dan kombinasi mode yang berbeda. Arsip mengelompokkan peta reguler serta peta esports, dan mencatat tema visual yang dapat mengubah suasana arena.",
    facts: [
      ["Skala", "Satu prop standar diperkirakan setara 5 meter; panjang hull Viking sekitar 5,6 meter sebagai pembanding."],
      ["Tema", "Arsip mencatat tema siang/senja/malam, musim gugur, musim dingin, dan luar angkasa. Tema luar angkasa memiliki gravitasi lebih rendah."],
      ["Mode & kapasitas", "Jumlah pemain maksimum dan mode yang tersedia berbeda per peta; periksa detail peta sebelum memilih strategi tim."],
      ["Matchmaking", "Arsip menyebut tema siang musim panas, senja, malam, musim dingin, dan musim gugur sebagai pilihan matchmaking."],
    ],
  },
  {
    id: "paints",
    title: "Cat & tampilan",
    subtitle: "Kategori kosmetik dan koleksi khusus",
    source: "Cat",
    url: "https://en.tankiwiki.com/Paints",
    summary:
      "Arsip cat mencakup cat dasar dan Garage, koleksi penawaran khusus, item event, cat animasi, hadiah esports/parkour, serta tampilan untuk administrasi dan helper.",
    facts: [
      ["Pilihan awal", "Pemain baru dapat memilih satu cat umum saat merakit tank untuk pertama kali."],
      ["Koleksi Garage", "Cat yang dijual di Garage dapat dicoba pada tank sebelum dipilih."],
      ["Koleksi terbatas", "Sebagian cat berasal dari event, paket khusus, kompetisi, atau peran komunitas tertentu."],
      ["Penjelajahan", "Gunakan kategori koleksi pada arsip sumber untuk menelusuri cat berdasarkan ketersediaan dan jenis tampilannya."],
    ],
  },
  {
    id: "ranks",
    title: "Pangkat & progres",
    subtitle: "XP, kenaikan pangkat, dan hadiah",
    source: "Pangkat",
    url: "https://en.tankiwiki.com/Ranks",
    summary:
      "Pangkat menunjukkan progres pengalaman pemain dan membuka perjalanan menuju rank tertinggi. Arsip mencatat 31 pangkat utama beserta aturan pengalaman dan misi hadiah kenaikan pangkat.",
    facts: [
      ["XP", "Pangkat baru dicapai dengan mengumpulkan Experience Points. Premium menambah XP yang diperoleh sebesar 50% menurut arsip."],
      ["Hadiah kenaikan", "Setiap kenaikan pangkat memicu misi khusus yang memberi satu kunci umum (Common Key)."],
      ["Phoenix", "Augment Phoenix meningkatkan skor pertempuran sebesar 40%, tetapi tidak menambah XP."],
      ["Setelah Legend", "Setiap tambahan 200.000 XP pada rank Legend menghasilkan tingkatan Legend bernomor berikutnya."],
    ],
  },
  {
    id: "supplies",
    title: "Supply & item sekali pakai",
    subtitle: "Peningkatan sementara dan drop di arena",
    source: "Supply",
    url: "https://en.tankiwiki.com/Supplies",
    summary:
      "Supply memberi efek sementara seperti pemulihan, pertahanan, kerusakan, kecepatan, ranjau, granat, atau pengisian Overdrive. Supply yang dipungut langsung aktif dan tidak disimpan sebagai stok Garage.",
    facts: [
      ["Boosted Armor", "Mengurangi kerusakan masuk 33% pada nilai dasar; drone yang ditingkatkan dapat menaikkan efek sampai 50%."],
      ["Boosted Damage", "Menambah kerusakan 50% pada nilai dasar; efek drone maksimum yang dicatat arsip mencapai 100%."],
      ["Speed Boost", "Menaikkan kecepatan hull dan putaran turret sebesar 40% menurut arsip."],
      ["Drop & cooldown", "Arsip mencatat jeda drop supply 84 detik. Cooldown antarsupply dapat berlaku, sementara drop yang dipungut tidak menambah stok."],
    ],
  },
];

export default function ReferenceLibrary() {
  const [selectedId, setSelectedId] = useState(TOPICS[0].id);
  const [search, setSearch] = useState("");

  const visibleTopics = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("id");
    if (!query) return TOPICS;
    return TOPICS.filter((topic) =>
      [topic.title, topic.subtitle, topic.summary, ...topic.facts.flat()]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(query),
    );
  }, [search]);
  const selectedTopic = visibleTopics.find((topic) => topic.id === selectedId) || visibleTopics[0];

  return (
    <section className="reference-library" aria-label="Arsip referensi Tanki Online">
      <div className="reference-library-intro">
        <div>
          <p className="eyebrow">ARSIP WIKI · RINGKASAN INDONESIA</p>
          <h2>Referensi permainan</h2>
          <p>Ringkasan praktis dari enam dokumen lokal, disusun ulang dalam bahasa Indonesia. Buka sumber untuk membaca artikel Wiki lengkap.</p>
        </div>
        <label className="reference-search">
          <span className="sr-only">Cari topik referensi</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari topik atau isi..." />
        </label>
      </div>

      <div className="reference-topic-grid" aria-label="Pilih topik referensi">
        {visibleTopics.map((topic) => (
          <button
            type="button"
            className={`reference-topic ${selectedTopic?.id === topic.id ? "is-selected" : ""}`}
            key={topic.id}
            aria-pressed={selectedTopic?.id === topic.id}
            onClick={() => setSelectedId(topic.id)}
          >
            <strong>{topic.title}</strong>
            <span>{topic.subtitle}</span>
          </button>
        ))}
      </div>

      {selectedTopic ? (
        <article className="reference-article">
          <header>
            <div>
              <p className="eyebrow">{selectedTopic.source.toUpperCase()} · RINGKASAN ARSIP</p>
              <h3>{selectedTopic.title}</h3>
            </div>
            <a href={selectedTopic.url} target="_blank" rel="noreferrer">Buka Wiki <span aria-hidden="true">↗</span></a>
          </header>
          <p className="reference-article-summary">{selectedTopic.summary}</p>
          <div className="reference-fact-grid">
            {selectedTopic.facts.map(([title, detail]) => (
              <section className="reference-fact" key={title}>
                <h4>{title}</h4>
                <p>{detail}</p>
              </section>
            ))}
          </div>
          <p className="reference-source-note">Ringkasan disarikan dari arsip lokal Tanki Online Wiki; angka dan ketersediaan dapat berubah mengikuti pembaruan game.</p>
        </article>
      ) : (
        <div className="empty-state reference-empty">
          <h2>Topik tidak ditemukan</h2>
          <p>Coba kata kunci lain, misalnya “peta”, “pangkat”, atau “kerusakan”.</p>
        </div>
      )}
    </section>
  );
}
