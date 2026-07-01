// Shared State Engine for Öğrenci Deneyimleri

const DB_KEY = 'ogrenci_deneyimleri_db';

// Default mock database structure matching actual site content
const defaultDatabase = {
  researches: [
    {
      id: 'res-1',
      title: 'Üniversite Öğrencilerinin Temel Problemleri (İstanbul Üniversitesi Örneği)',
      tags: ['İstanbul Ü.', 'Nicel', 'Sosyoloji'],
      icon: 'fa-solid fa-graduation-cap',
      summary: 'İstanbul Üniversitesi öğrencilerinin barınma, beslenme, ekonomik ve akademik memnuniyet düzeylerinin araştırılması.',
      content: 'Bu araştırma, Öğrenci Deneyimleri ekibinin yürüttüğü ilk büyük ölçekli nicel saha araştırmasıdır. İstanbul Üniversitesi\'nin farklı fakültelerinden 1.200 öğrenci ile yüz yüze ve çevrim içi anket yöntemiyle veri toplanmıştır.\n\n### Araştırma Bulguları\n- **Ekonomik Sorunlar:** Katılımcı öğrencilerin %68\'i aylık kişisel bütçesinin temel giderlerini karşılamada yetersiz olduğunu belirtmiştir.\n- **Barınma Koşulları:** Öğrencilerin %42\'si devlet/özel yurtlarında kaldığını, yurtlarda kalanların %58\'i ise oda kapasiteleri ve ders çalışma alanlarının yetersizliğinden yakınmaktadır.\n- **Beslenme ve Sağlık:** Öğün atlamak zorunda kaldığını beyan eden öğrencilerin oranı %34 seviyesindedir. Kampüs yemekhane hizmetlerinden genel memnuniyet oranı ise %48\'dir.\n\n### Metodoloji\nAraştırma, tesadüfi olmayan kota örnekleme yöntemi kullanılarak gerçekleştirilmiş olup, SPSS ile frekans ve çapraz tablo analizlerine tabi tutulmuştur. Bulgular, öğrencilerin yaşam koşullarının iyileştirilmesi adına idari mercilere sunulmak üzere raporlaştırılmıştır.',
      fileUrl: 'assets/img/a1_tasarim.jpg',
      date: '2026-05-15',
      gallery: [
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%25' height='100%25' fill='%230f223d'/><text x='50%25' y='45%25' dominant-baseline='middle' text-anchor='middle' font-family='Outfit, sans-serif' font-size='24' fill='%2385b7eb' font-weight='bold'>İstanbul Üniversitesi Kampüsü</text><text x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' font-family='Outfit, sans-serif' font-size='16' fill='%23b8cce4'>Saha Çalışması - Yüz Yüze Görüşmeler</text></svg>",
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%25' height='100%25' fill='%230c1626'/><text x='50%25' y='45%25' dominant-baseline='middle' text-anchor='middle' font-family='Outfit, sans-serif' font-size='22' fill='%2385b7eb' font-weight='bold'>Anket Uygulama Süreci</text><text x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' font-family='Outfit, sans-serif' font-size='14' fill='%23b8cce4'>Farklı fakültelerden 1.200 öğrenci katılımı</text></svg>"
      ],
      charts: [
        { title: 'Aylık Gelirin Temel Giderleri Karşılama Durumu (%)', type: 'pie', labels: ['Yetersiz', 'Kısmen Yeterli', 'Tamamen Yeterli'], values: [68, 22, 10] },
        { title: 'Barınma Tiplerine Göre Öğrenci Dağılımı', type: 'bar', labels: ['Devlet Yurdu', 'Özel Yurt', 'Öğrenci Evi', 'Aile Yanı'], values: [42, 18, 25, 15] }
      ],
      attachments: [
        { title: 'İÜ Öğrenci Deneyimleri Nihai Raporu (PDF)', fileUrl: 'data:text/plain;charset=utf-8,İstanbul Üniversitesi Araştırma Raporu Eki İçeriği...', fileName: 'istanbul_uni_ogrenci_problemleri_rapor.pdf' },
        { title: 'Temel Problemler Ham Veri Seti (Excel)', fileUrl: 'data:text/plain;charset=utf-8,İstanbul Üniversitesi Ham Veri Seti Eki İçeriği...', fileName: 'istanbul_uni_ogrenci_problemleri_veri.xlsx' }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Lideri' },
        { memberId: 'member-2', role: 'Veri Analisti' },
        { memberId: 'member-4', role: 'Saha Koordinatörü' }
      ]
    },
    {
      id: 'res-5',
      title: 'İstanbul Üniversitesi Öğrencilerinin Üniversitede Farklı Kültürlerle Olan Etkileşimlerinin Kültürlerarası Duyarlılıklarına Etkisi',
      tags: ['İstanbul Ü.', 'Nitel', 'Kültürlerarası'],
      icon: 'fa-solid fa-earth-americas',
      summary: 'İstanbul Üniversitesi öğrencilerinin yabancı öğrenciler ile sosyalleşmesi ve kültürlerarası duyarlılık faktörleri.',
      content: 'İstanbul Üniversitesi öğrencilerinin yabancı öğrenciler ile sosyalleşmeleri çerçevesinde geliştirdikleri kültürlerarası duyarlılığa etki eden faktörlerin tespit edilmesi amaçlanmıştır.\n\n### Araştırma Bulguları\n- **Kültürel Etkileşim:** Farklı kültürlerden bireylerle tanışmaya hevesli olan öğrencilerin oranı oldukça yüksek bulunmuştur.\n- **Dil Becerileri ve Deneyim:** Yabancı dil bilme ve Erasmus/Yurtdışı deneyiminin kültürlerarası duyarlılığa olumlu yönde anlamlı bir etkisi olduğu gözlenmiştir.\n- **Akademik Destek:** Öğrencilerin büyük kısmı üniversitenin kültürel çeşitlilik imkanı sağladığını ancak entegrasyon etkinliklerinin artırılması gerektiğini düşünmektedir.\n\n### Metodoloji\nAraştırmada İÜ öğrencilerinin farklı kültürlere duyarlılığını ölçen 28 soru içeren anket formu uygulanmış, elde edilen veriler betimsel istatistik metotlarıyla analiz edilmiştir.\n\n### Emeği Geçenler\n- **Araştırmacı:** İpek Elif Soğancıoğlu\n- **Araştırma Koordinatörü:** Ayşe Feda Kaya\n- **Editör:** Hilal Tunalı\n- **Tasarım:** Türkmen Demir\n- **Yazılım:** Yusuf Onur Şimşek',
      fileUrl: 'assets/img/t1_tasarim.jpg',
      date: '2026-05-01',
      gallery: [
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%25' height='100%25' fill='%230f223d'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Outfit, sans-serif' font-size='22' fill='%2385b7eb' font-weight='bold'>Kültürlerarası Entegrasyon Atölyesi</text></svg>"
      ],
      charts: [
        { title: 'Yabancı Öğrencilerle Sosyalleşme İsteği', type: 'doughnut', labels: ['Çok İstekli', 'İstekli', 'Kararsız', 'İsteksiz'], values: [55, 30, 10, 5] },
        { title: 'Yurtdışı Deneyiminin Duyarlılığa Etkisi', type: 'bar', labels: ['Çok Olumlu', 'Olumlu', 'Kararsız', 'Olumsuz'], values: [70, 20, 8, 2] }
      ],
      attachments: [
        { title: 'Kültürlerarası Duyarlılık Araştırma Makalesi (PDF)', fileUrl: 'data:text/plain;charset=utf-8,Kültürlerarası Duyarlılık Makale Eki İçeriği...', fileName: 'kulturlerarasi_duyarlilik_makale.pdf' }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Koordinatörü' },
        { memberId: 'member-5', role: 'Editör' },
        { memberId: 'member-6', role: 'Tasarım' },
        { memberId: 'member-1', role: 'Yazılım' }
      ]
    },
    {
      id: 'res-6',
      title: 'Farklı İstanbul Üniversitesi Bölümleri, Öğrencilerin Öğrencilik Deneyimlerinde Bir Fark Oluşturur Mu?',
      tags: ['İstanbul Ü.', 'Akademik', 'Sosyallik'],
      icon: 'fa-solid fa-layer-group',
      summary: 'İstanbul Üniversitesinde okunan bölümün öğrencilerin sosyallik ve akademik disiplin düzeylerine etkisinin incelenmesi.',
      content: 'İstanbul Üniversitesinde farklı bölümlerde okuyan öğrencilerin, başta sosyallik ve akademik disiplin olmak üzere farklı alanlarda yaşadıkları öğrenci deneyimlerinin ne derecede farklılık gösterdiğini belirlemek amacıyla yürütülmüştür.\n\n### Araştırma Detayları\n- **Sosyallik ve Akademik Farklar:** Fen ve sosyal bilimler bölümleri arasında ders dışı sosyallik olanakları açısından anlamlı farklar gözlemlenmiştir.\n- **Disiplin ve Tutum:** Akademik personelin tutumu ve derslerin müfredat yapısı öğrencilerin çalışma disiplini üzerinde doğrudan etkilidir.\n- **Bölüm Getirileri:** Betimleyici araştırma bulguları, bölüm bazlı kararlar vermede yeni öğrencilere rehberlik edecek kapsamlı bir veri havuzu oluşturmaktadır.\n\n### Emeği Geçenler\n- **Araştırmacı:** Rabia Danışmaz\n- **Araştırma Koordinatörü:** Ayşe Feda Kaya\n- **Editör:** Başak Dicle Aydın\n- **Yazı Düzenleme Koordinatörü:** Hilal Tunalı\n- **Tasarım:** Ayça Hatun Çalışkan & Türkmen Demir\n- **Yazılım:** Yusuf Onur Şimşek',
      fileUrl: 'assets/img/t2_tasarim.jpg',
      date: '2026-04-20',
      charts: [
        { title: 'Ders Dışı Sosyalleşme Memnuniyeti (Bölüm Bazlı %)', type: 'bar', labels: ['Sosyal Bilimler', 'Fen Bilimleri', 'Mühendislik', 'Sağlık Bilimleri'], values: [75, 45, 38, 25] }
      ],
      attachments: [
        { title: 'Bölüm Karşılaştırmalı Veri Tablosu (Excel)', fileUrl: 'data:text/plain;charset=utf-8,Bölüm Karşılaştırmalı Veri Tablosu', fileName: 'bolum_deneyim_karsilastirma.xlsx' }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Koordinatörü' },
        { memberId: 'member-5', role: 'Yazı Düzenleme' },
        { memberId: 'member-6', role: 'Görsel Tasarım' },
        { memberId: 'member-1', role: 'Yazılım' }
      ]
    },
    {
      id: 'res-2',
      title: 'Üniversite Öğrencilerinin Temel Sorunları (Sakarya Üniversitesi Örneği)',
      tags: ['Sakarya Ü.', 'Karma Metot', 'Barınma'],
      icon: 'fa-solid fa-chart-line',
      summary: 'Sakarya Üniversitesi öğrencilerinin yerleşke içi yaşam kalitesi, ulaşım ve kentsel entegrasyon deneyimleri.',
      content: 'Sakarya Üniversitesi Esentepe Kampüsü ve meslek yüksekokullarında öğrenim gören öğrenciler üzerine bağımsız olarak gerçekleştirilen bu araştırmada nicel anketler ile nitel odak grup görüşmeleri bir arada yürütülmüştür.\n\n### Bulgular ve Analizler\n- **Ulaşım Deneyimleri:** Sakarya içindeki toplu taşıma hatlarının sıklığı ve kampüse tırmanan yollardaki yoğunluk öğrencilerin %74\'ü tarafından birincil stres kaynağı olarak gösterilmiştir.\n- **Kampüs Yaşamı:** Kütüphane olanaklarının 7/24 hizmet vermesi memnuniyet yaratırken, sosyal ve kültürel faaliyetlerin çeşitliliği yetersiz bulunmaktadır.\n- **Sosyal Uyum:** Farklı şehirlerden Sakarya\'ya gelen öğrencilerin yerel halkla ve esnafla kurduğu sosyo-ekonomik ilişkiler, odak grup görüşmelerinde detaylandırılmıştır.\n\n### Sonuç\nBu rapor, Sakarya Üniversitesi öğrencilerinin kentsel yaşamda karşılaştıkları ekonomik ve idari zorlukları somut verilerle açıklayan en kapsamlı bağımsız çalışmalardan biridir.',
      fileUrl: 'assets/img/a2_tasarim.jpg',
      date: '2026-04-10',
      charts: [
        { title: 'Toplu Taşıma Memnuniyetsizlik Sebepleri (%)', type: 'pie', labels: ['Sefer Sıklığı Azlığı', 'Hatların Yetersizliği', 'Ücret Yüksekliği', 'Konfor / Kalabalık'], values: [45, 20, 15, 20] }
      ],
      attachments: [
        { title: 'SAÜ Kampüs Yaşamı Değerlendirme Raporu (PDF)', fileUrl: 'data:text/plain;charset=utf-8,SAÜ Kampüs Yaşamı Rapor Eki', fileName: 'sau_kampus_yasami_rapor.pdf' }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Lideri' },
        { memberId: 'member-4', role: 'Saha Yönetimi' }
      ]
    },
    {
      id: 'res-7',
      title: 'Üniversite Bölümlerine Göre Öğrencilerin Yaşadıkları Sağlık Sorunlarının İncelenmesi',
      tags: ['Sağlık', 'Fiziksel', 'Mental'],
      icon: 'fa-solid fa-heart-pulse',
      summary: 'Akademik disiplinlerin çalışma temposunun stres ve fiziksel/zihinsel sağlık sorunları ile olan bağlantısı.',
      content: 'Üniversite öğrencilerinde stres ve yorgunluğa bağlı olarak gelişen sağlık sorunlarının okudukları bölümlerin ders çalışma yoğunluğuyla ilişkisi irdelenmiştir.\n\n### Öne Çıkan Bulgular\n- **Akademik Başarı ve Sağlık:** Sınav dönemlerindeki yoğun stresin uykusuzluk, duruş bozuklukları ve göz yorulmalarına yol açtığı tespit edilmiştir.\n- **Kronik vs. Geçici:** Öğrencilerin sağlık sorunlarının önemli bir kısmının üniversite eğitimine başladıktan sonra tetiklendiği veya arttığı belirlenmiştir.\n- **Mental Sağlık:** Doktor teşhisi ve öğrencilerin kendilerine koydukları teşhisler arasında farklar olmakla beraber stres seviyesi temel belirleyicidir.\n- **Araştırmacı:** Ecemsu Sarıkaya\n- **Araştırma Koordinatörü:** Ayşe Feda Kaya\n- **Editör:** Ezgi Nur Özen\n- **Tasarım:** Türkmen Demir\n- **Yazılım:** Yusuf Onur Şimşek',
      fileUrl: 'assets/img/t3_tasarim.jpg',
      date: '2026-04-05',
      charts: [
        { title: 'Bölümlere Göre Haftalık Ortalama Stres Seviyesi (10 Üzerinden)', type: 'bar', labels: ['Tıp / Diş Hekimliği', 'Mühendislik', 'Güzel Sanatlar', 'İktisat / İşletme'], values: [8.7, 7.5, 6.8, 5.4] }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Koordinatörü' },
        { memberId: 'member-6', role: 'Tasarım' },
        { memberId: 'member-1', role: 'Yazılım' }
      ]
    },
    {
      id: 'res-3',
      title: 'Öğrencilerin Ders Katılımına Yönelik Motivasyon Eksikliğinin Nedenleri',
      tags: ['Akademik', 'Nitel', 'Eğitim'],
      icon: 'fa-solid fa-book-open',
      summary: 'Üniversite öğrencilerinin derslere karşı ilgisizlik ve motivasyon kaybının psikolojik ve yapısal sebepleri.',
      content: 'COVID-19 sonrası hibrit/yüz yüze eğitim geçiş sürecinde öğrencilerin derslere katılım motivasyonundaki belirgin düşüşü inceleyen bu nitel araştırmada, farklı üniversitelerden 45 öğrenci ile derinlemesine mülakatlar yapılmıştır.\n\n### Temel Bulgular\n1. **Gelecek Kaygısı:** Öğrencilerin %80\'i mezuniyet sonrası iş bulma kaygısı nedeniyle mevcut derslerin mesleki yetkinlik kazandırmadığına inanmakta ve bu yüzden motivasyon kaybı yaşamaktadır.\n2. **Pedagojik Yöntemler:** Düz anlatım yöntemine dayalı monoton ders işleme biçiminin derse katılımı baltaladığı, interaktif ve vaka analizine dayalı derslerin katılımı artırdığı görülmüştür.\n3. **Maddi Sıkıntılar:** Yarı zamanlı çalışmak zorunda olan öğrencilerin yorgunluk ve zaman darlığı sebebiyle dersleri takip edemediği saptanmıştır.\n\n### Politika Önerileri\nMüfredatların sektör ihtiyaçlarına göre güncellenmesi ve akademisyenlerin interaktif öğretim teknikleri konusunda desteklenmesi elzemdir.',
      fileUrl: 'assets/img/t6_tasarim.png',
      date: '2026-03-22',
      charts: [
        { title: 'Derse Katılım Motivasyonunu Düşüren Sebepler (%)', type: 'doughnut', labels: ['Gelecek Kaygısı', 'Monoton Ders İşleme', 'Maddi Sıkıntılar', 'Diğer Sebepler'], values: [40, 25, 20, 15] }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Lideri' },
        { memberId: 'member-5', role: 'Editoryal İnceleme' }
      ]
    },
    {
      id: 'res-8',
      title: 'Sosyal Medyanın Öğrencilerin Dikkat Bozukluğuna Etkisi',
      tags: ['Sosyal Medya', 'Odaklanma', 'Sınavlar'],
      icon: 'fa-solid fa-mobile-screen',
      summary: 'Sosyal medya kullanım sürelerinin öğrencilerin dikkat süreleri, odaklanma becerileri ve sınav başarıları üzerindeki etkileri.',
      content: 'Sosyal medyadaki sürekli uyarıcıların dikkat sürelerini ve bilişsel işlevleri nasıl etkilediği incelenmiştir.\n\n### Bulgular ve Sonuçlar\n- **Odaklanma Engelleri:** Günlük 5 saatten fazla sosyal medya kullanan öğrencilerde odaklanma problemleri anlamlı düzeyde yüksek seyretmektedir.\n- **Bölüm Farklılıkları:** Sayısal odaklı ders alan öğrenciler, sözel yoğunluklu derslere kıyasla anlık odaklanmada farklı dirençler gösterebilmektedir.\n- **Çözüm Yöntemleri:** Pomodoro gibi popüler çalışma tekniklerinin ve düzenli spor/uyku alışkanlığının odaklanma becerisini olumlu etkilediği doğrulanmıştır.\n\n### Emeği Geçenler\n- **Araştırmacı:** Elif İrem Kara\n- **Araştırma Koordinatörü:** Ayşe Feda Kaya\n- **Editör:** Elif Nisa Alpay\n- **Metin Düzenleme Koordinatörü:** Hilal Tunalı\n- **Tasarım:** Türkmen Demir & Ayça Hatun Çalışkan\n- **Yazılım:** Yusuf Onur Şimşek',
      fileUrl: 'assets/img/t4_tasarim.jpg',
      date: '2026-03-15',
      charts: [
        { title: 'Günlük Sosyal Medya Kullanım Süreleri', type: 'pie', labels: ['0-2 Saat', '2-4 Saat', '4-6 Saat', '6+ Saat'], values: [10, 25, 40, 25] }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Koordinatörü' },
        { memberId: 'member-5', role: 'Metin Düzenleme' },
        { memberId: 'member-6', role: 'Tasarım' },
        { memberId: 'member-1', role: 'Yazılım' }
      ]
    },
    {
      id: 'res-4',
      title: 'İstanbul Üniversitesi Öğrencilerinin Gelir Kaynaklarının Kapsamli Bir Haritasi',
      tags: ['İstanbul Ü.', 'Finansal', 'Nicel'],
      icon: 'fa-solid fa-wallet',
      summary: 'Öğrencilerin burs, aile desteği ve çalışma hayatı dengesinin bütçe dağılımlarına etkisinin haritalandırılması.',
      content: 'Öğrencilerin artan bütçe baskısı altında bütçelerini nasıl yönettiklerini ve gelir kaynaklarını analiz etmek amacıyla 980 student katılımıyla gerçekleştirilmiş nicel bir tarama araştırmasıdır.\n\n### Bulgular\n- **Gelir Dağılımı:** Katılımcıların %56\'sı aile desteği alırken, %38\'i yarı zamanlı veya serbest zamanlı (freelance) işlerde çalışmaktadır. KYK burs veya kredi alanların oranı ise %48\'dir.\n- **Gider Kalemleri:** Gelirin en büyük kısmı sırasıyla kira/yurt ücreti (%45), gıda (%30) ve ulaşım (%12) kalemlerine harcanmaktadır. Kültür, sanat ve eğlenceye ayrılan pay %5\'in altındadır.\n- **Borçluluk Oranı:** Öğrencilerin %62\'si kredi kartı veya arkadaş/aile borcuyla ayı kapattığını beyan etmiştir.\n\n### Özet\nBu araştırma, öğrencilerin eğitim hayatını sürdürebilmek için ciddi bir finansal baskı altında olduğunu ve eğitim dışı işlerde çalışmanın akademik başarıyı olumsuz etkilediğini kantitatif olarak ortaya koymuştur.',
      fileUrl: 'assets/img/t2_tasarim.jpg',
      date: '2026-02-18',
      charts: [
        { title: 'Öğrenci Gelir Kaynakları Dağılımı (%)', type: 'doughnut', labels: ['Aile Desteği', 'Burs / Kredi (KYK)', 'Yarı Zamanlı Çalışma', 'Freelance / Ek Gelir'], values: [45, 30, 20, 5] },
        { title: 'Öğrenci Aylık Gider Kalemleri (%)', type: 'pie', labels: ['Kira / Yurt', 'Beslenme / Gıda', 'Ulaşım', 'Sosyal Aktivite', 'Eğitim / Kitap'], values: [45, 30, 12, 8, 5] }
      ],
      attachments: [
        { title: 'Gelir ve Gider Haritası Ek Raporu (PDF)', fileUrl: 'data:text/plain;charset=utf-8,Gelir ve Gider Haritası Ek Rapor İçeriği...', fileName: 'gelir_haritasi_raporu.pdf' }
      ],
      contributors: [
        { memberId: 'member-3', role: 'Araştırma Lideri' },
        { memberId: 'member-2', role: 'İstatistik Analizi' }
      ]
    }
  ],
  team: [
    {
      id: 'member-1',
      name: 'Yusuf Onur Şimşek',
      title: 'Genel Koordinatör & Yazılım Departmanı Başkanı',
      department: 'Yazılım',
      avatar: 'assets/img/yos.jpg',
      isLeader: true,
      desc: 'Öğrenci Deneyimleri platformunun kurucusu ve genel koordinasyon sorumlusu. Platformun dijital altyapısı ve stratejik yönetimiyle ilgilenmektedir.',
      email: 'yusufonur@ogrencideneyimleri.com',
      linkedin: 'https://www.linkedin.com/in/yusufonursimsek',
      instagram: 'https://www.instagram.com/yusufonur'
    },
    {
      id: 'member-2',
      name: 'Müfide Ceren Vural',
      title: 'Genel Koordinatör Yardımcısı & Veri Analizi Departmanı Başkanı',
      department: 'Veri Analizi',
      avatar: 'assets/img/mcv.jpg',
      isLeader: true,
      desc: 'İstatistiksel veri analizi süreçlerinin yönetiminden ve platformun iç işleyiş koordinasyonundan sorumludur.',
      email: 'cerenvural@ogrencideneyimleri.com',
      linkedin: 'https://www.linkedin.com/in/cerenvural',
      instagram: 'https://www.instagram.com/cerenvural'
    },
    {
      id: 'member-3',
      name: 'Damla Yalçın',
      title: 'Araştırma Departmanı Başkanı',
      department: 'Araştırma',
      avatar: 'assets/img/profilsiz.jpg',
      isLeader: true,
      desc: 'Araştırma konularının belirlenmesi, hipotezlerin kurulması ve etik kurul onay süreçlerinin yürütülmesinden sorumludur.',
      email: 'damlayalcin@ogrencideneyimleri.com',
      linkedin: 'https://www.linkedin.com/in/damlayalcin',
      instagram: ''
    },
    {
      id: 'member-4',
      name: 'Hayat Dost',
      title: 'Saha Departmanı Başkanı',
      department: 'Saha',
      avatar: 'assets/img/hd.jpg',
      isLeader: true,
      desc: 'Anketlerin sahada uygulanması, veri toplama süreçleri ve saha ekiplerinin koordinasyonunu yönetmektedir.',
      email: 'hayatdost@ogrencideneyimleri.com',
      linkedin: '',
      instagram: 'https://www.instagram.com/hayatdost'
    },
    {
      id: 'member-5',
      name: 'Hilal Tunalı',
      title: 'Şef Editör',
      department: 'Editör',
      avatar: 'assets/img/ht.jpg',
      isLeader: false,
      desc: 'Raporlaştırılan araştırmaların akademik dile uygunluğu ve metin editörlüğünü üstlenmiştir.',
      email: 'hilaltunali@ogrencideneyimleri.com',
      linkedin: '',
      instagram: ''
    },
    {
      id: 'member-6',
      name: 'Türkmen Demir',
      title: 'Sanat Yönetmeni',
      department: 'Tasarım',
      avatar: 'assets/img/td.jpg',
      isLeader: false,
      desc: 'Platformun sosyal medya görsel kimliği, web tasarımı ve yayın tasarımlarından sorumludur.',
      email: 'turkmendemir@ogrencideneyimleri.com',
      linkedin: 'https://www.linkedin.com/in/turkmendemir',
      instagram: 'https://www.instagram.com/turkmendemir'
    }
  ],
  activities: [
    {
      id: 'act-1',
      category: 'egitim',
      name: 'Bilimsel Araştırma Metotları Eğitimi',
      date: '2026-05-20',
      description: 'Ekip üyelerimizin ve dışarıdan katılan üniversite öğrencilerinin nicel ve nitel araştırma metodolojileri konusundaki teorik bilgi birikimini güçlendirmek amacıyla düzenlenen 4 haftalık seminer serisi.',
      pdfUrl: 'data:application/pdf;base64,JVBERi0xLjQKJdPr6gogMSAwIG9iagogIDw8IC9UeXBlIC9DYXRhbG9nIC9QYWdlcyAyIDAgUiA+PiBlbmRvYmoKMiAwIG9iagogIDw8IC9UeXBlIC9QYWdlcyAvS2lkcyBbIDMgMCBSIF0gL0NvdW50IDEgPj4gZW5kb2JqCjMgMCBvYmoKICA8PCAvVHlwZSAvUGFnZSAvUGFyZW50IDIgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUgODQyIF0gL1Jlc291cmNlcyA8PCA+PiAvQ29udGVudHMgNCAwIFIgPj4gZW5kb2JqCjQgMCBvYmoKICA8PCAvTGVuZ3RoIDU5ID4+IHN0cmVhbQogIDcgMCBvYmogKkJpbGltc2VsIEFyYcWfdMSxcm1hIE1ldG90bGFyaSBFxJ9pdGltaSBEb2vDvG1hbsSxKiBlbmRvYmoKICBlbmRzdHJlYW0gZW5kb2JqCiB4cmVmCiAwIDUKIDAwMDAwMDAwMDAgNjU1MzUgZiAKIDAwMDAwMDAwMTUgMDAwMDAgbiAKIDAwMDAwMDAwNzAgMDAwMDAgbiAKIDAwMDAwMDAxMzAgMDAwMDAgbiAKIDAwMDAwMDAyMzAgMDAwMDAgbiAKIHRyYWlsZXIKICA8PCAvU2l6ZSA1IC9Sb290IDEgMCBSID4+CiBzdGFydHhyZWYKIDM0MAogJSVFT0YK',
      contributors: [
        { memberId: 'member-3', role: 'Eğitmen & Program Tasarımı' },
        { memberId: 'member-2', role: 'İçerik Hazırlığı' }
      ]
    },
    {
      id: 'act-2',
      category: 'atolye',
      name: 'SPSS ile Uygulamalı Veri Analizi Atölyesi',
      date: '2026-06-02',
      description: 'Saha ekibimizin topladığı anket verilerinin SPSS programına aktarılması, veri temizliği, güvenirlik analizleri ve hipotez testlerinin uygulamalı olarak gerçekleştirildiği yoğunlaştırılmış atölye çalışması.',
      pdfUrl: 'data:application/pdf;base64,JVBERi0xLjQKJdPr6gogMSAwIG9iagogIDw8IC9UeXBlIC9DYXRhbG9nIC9QYWdlcyAyIDAgUiA+PiBlbmRvYmoKMiAwIG9iagogIDw8IC9UeXBlIC9QYWdlcyAvS2lkcyBbIDMgMCBSIF0gL0NvdW50IDEgPj4gZW5kb2JqCjMgMCBvYmoKICA8PCAvVHlwZSAvUGFnZSAvUGFyZW50IDIgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUgODQyIF0gL1Jlc291cmNlcyA8PCA+PiAvQ29udGVudHMgNCAwIFIgPj4gZW5kb2JqCjQgMCBvYmoKICA8PCAvTGVuZ3RoIDUyID4+IHN0cmVhbQogIDcgMCBvYmogKlNQU1MgVWlndWxhbWFsaSBWZXJpIEF1YWxpemkgQXRvbHllc2kqIGVuZG9iagogIGVuZHN0cmVhbSBlbmRvYmoKIHhyZWYKIDAgNQogMDAwMDAwMDAwMCA2NTUzNSBmIAogMDAwMDAwMDAxNSAwMDAwMCBuIAogMDAwMDAwMDA3MCAwMDAwMCBuIAogMDAwMDAwMDEzMCAwMDAwMCBuIAogMDAwMDAwMDIzMCAwMDAwMCBuIAogdHJhaWxlcgogIDw8IC9TaXplIDUgL1Jvb3QgMSAwIFIgPj4KIHN0YXJ0eHJlZgogMzMzCiAlJUVPRgo=',
      contributors: [
        { memberId: 'member-2', role: 'Atölye Lideri' },
        { memberId: 'member-5', role: 'Veri Temizliği & Edit' }
      ]
    },
    {
      id: 'act-3',
      category: 'etkinlik',
      name: 'Sakarya Üniversitesi Ekip Toplantısı ve Saha Planlaması',
      date: '2026-06-12',
      description: 'Sakarya Üniversitesi\'ndeki ekip üyelerimizle Esentepe Kampüsü\'nde gerçekleştirilen yüz yüze toplantıda, gelecek dönem yürütülecek anket saha operasyonunun takvimlendirilmesi yapılmıştır.',
      pdfUrl: '',
      contributors: [
        { memberId: 'member-4', role: 'Saha Koordinasyonu' },
        { memberId: 'member-6', role: 'Organizasyon' }
      ]
    }
  ],
  stats: {
    stat1: { value: '8+', label: 'Yapılan Araştırma' },
    stat2: { value: '2.500+', label: 'Ulaşılan Öğrenci' },
    stat3: { value: '45+', label: 'Aktif Ekip Üyesi' },
    stat4: { value: '3+', label: 'İş Birliği Yapılan Üni.' }
  },
  config: {
    passcode: 'od123'
  }
};

// State Manager class
class AppDatabase {
  constructor() {
    this.data = this.load();
  }

  // Load database from localStorage
  load() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        this.save(defaultDatabase);
        return JSON.parse(JSON.stringify(defaultDatabase));
      }
      const parsed = JSON.parse(raw);
      // Ensure stats match default values if not customized
      if (!parsed.stats || Object.keys(parsed.stats).length === 0) {
        parsed.stats = defaultDatabase.stats;
      }
      // Guarantee that all 8 default researches are populated and updated with new schema if missing
      const hasNewSchema = parsed.researches && parsed.researches.some(r => r.contributors !== undefined);
      if (!parsed.researches || parsed.researches.length < 8 || !hasNewSchema) {
        parsed.researches = JSON.parse(JSON.stringify(defaultDatabase.researches));
        this.save(parsed);
      }
      // Reset config/passcode to default to resolve any browser localstorage blockages
      if (!parsed.config || parsed.config.passcode !== 'od123') {
        parsed.config = { passcode: 'od123' };
        this.save(parsed);
      }

      // Migrate researches schema
      if (parsed.researches) {
        let resUpdated = false;
        parsed.researches.forEach(r => {
          if (r.contributors === undefined) {
            const defaultRes = defaultDatabase.researches.find(dr => dr.id === r.id);
            r.contributors = defaultRes && defaultRes.contributors ? JSON.parse(JSON.stringify(defaultRes.contributors)) : [];
            resUpdated = true;
          }
        });
        if (resUpdated) {
          this.save(parsed);
        }
      }

      // Migrate team members schema
      if (parsed.team) {
        let teamUpdated = false;
        parsed.team.forEach(m => {
          if (m.email === undefined) { m.email = ""; teamUpdated = true; }
          if (m.linkedin === undefined) { m.linkedin = ""; teamUpdated = true; }
          if (m.instagram === undefined) { m.instagram = ""; teamUpdated = true; }
        });
        // Auto-upgrade old default team members to have default social media links
        if (parsed.team.length === defaultDatabase.team.length && parsed.team.every(m => m.email === "")) {
          parsed.team = JSON.parse(JSON.stringify(defaultDatabase.team));
          teamUpdated = true;
        }
        if (teamUpdated) {
          this.save(parsed);
        }
      } else {
        parsed.team = JSON.parse(JSON.stringify(defaultDatabase.team));
        this.save(parsed);
      }

      // Migrate activities schema
      if (parsed.activities) {
        let actUpdated = false;
        parsed.activities.forEach(a => {
          if (a.pdfUrl === undefined) { a.pdfUrl = ""; actUpdated = true; }
          if (a.contributors === undefined) { a.contributors = []; actUpdated = true; }
        });
        // Auto-upgrade old default activities to have default PDFs and contributors
        if (parsed.activities.length === defaultDatabase.activities.length && parsed.activities.every(a => a.pdfUrl === "")) {
          parsed.activities = JSON.parse(JSON.stringify(defaultDatabase.activities));
          actUpdated = true;
        }
        if (actUpdated) {
          this.save(parsed);
        }
      } else {
        parsed.activities = JSON.parse(JSON.stringify(defaultDatabase.activities));
        this.save(parsed);
      }

      return parsed;
    } catch (e) {
      console.warn('LocalStorage access blocked by browser security or data is corrupt. Using in-memory fallback.', e);
      return JSON.parse(JSON.stringify(defaultDatabase));
    }
  }

  // Save database to localStorage
  save(dataObj) {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(dataObj || this.data));
    } catch (e) {
      console.warn('LocalStorage write blocked by browser security.', e);
    }
  }

  // Get data slices
  getResearches() {
    return this.data.researches || [];
  }

  getTeam() {
    return this.data.team || [];
  }

  getActivities() {
    return this.data.activities || [];
  }

  getStats() {
    return this.data.stats || defaultDatabase.stats;
  }

  getConfig() {
    return this.data.config || defaultDatabase.config;
  }

  // Verify Admin passcode
  verifyPasscode(code) {
    const config = this.getConfig();
    return config.passcode === code;
  }

  // Update Passcode
  updatePasscode(newCode) {
    this.data.config.passcode = newCode;
    this.save();
    return true;
  }

  // Statistics updates
  updateStats(statsObj) {
    this.data.stats = statsObj;
    this.save();
    return true;
  }

  // Researches CRUD
  saveResearch(research) {
    if (!this.data.researches) this.data.researches = [];
    
    if (research.id) {
      // Edit
      const idx = this.data.researches.findIndex(r => r.id === research.id);
      if (idx !== -1) {
        this.data.researches[idx] = { ...this.data.researches[idx], ...research };
      }
    } else {
      // Add
      research.id = 'res-' + Date.now();
      this.data.researches.unshift(research);
    }
    this.save();
    return research;
  }

  deleteResearch(id) {
    this.data.researches = this.data.researches.filter(r => r.id !== id);
    this.save();
    return true;
  }

  // Team CRUD
  saveTeamMember(member) {
    if (!this.data.team) this.data.team = [];
    
    if (member.id) {
      const idx = this.data.team.findIndex(t => t.id === member.id);
      if (idx !== -1) {
        this.data.team[idx] = { ...this.data.team[idx], ...member };
      }
    } else {
      member.id = 'member-' + Date.now();
      this.data.team.push(member);
    }
    this.save();
    return member;
  }

  deleteTeamMember(id) {
    this.data.team = this.data.team.filter(t => t.id !== id);
    this.save();
    return true;
  }

  // Activities CRUD
  saveActivity(activity) {
    if (!this.data.activities) this.data.activities = [];
    
    if (activity.id) {
      const idx = this.data.activities.findIndex(a => a.id === activity.id);
      if (idx !== -1) {
        this.data.activities[idx] = { ...this.data.activities[idx], ...activity };
      }
    } else {
      activity.id = 'act-' + Date.now();
      this.data.activities.unshift(activity);
    }
    this.save();
    return activity;
  }

  deleteActivity(id) {
    this.data.activities = this.data.activities.filter(a => a.id !== id);
    this.save();
    return true;
  }
}

// Global instance
const db = new AppDatabase();

// Utility: File to Base64
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

// Custom Toast notifications
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation';
  toast.innerHTML = `
    <i class="${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'fade-in 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
