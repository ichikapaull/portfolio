import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "mentora",
    title: "Mentora",
    summary:
      "Öğrenci, öğretmen, okul ve yöneticilerin gerçek iş akışları etrafında tasarlanan yapay zekâ destekli eğitim platformu.",
    longSummary:
      "Mentora; ödevleri, konu anlatımını, görsel soru yardımını, öğrenci sohbetlerini, öğretmen iş akışlarını, kurum yönetimini ve kişiselleştirilmiş öğrenmeyi birbirinden kopuk özellikler yerine tek bir ürün sistemi olarak ele alıyor.",
    stage: "in-development",
    stageLabel: "Geliştirme aşamasında",
    role: "Kurucu, ürün tasarımcısı ve full-stack geliştirici",
    problem:
      "Eğitim yazılımları çoğu zaman zekâyı yüzeye eklerken okulun asıl iş akışını parçalı bırakıyor. Öğrenci, öğretmen ve yöneticiler aynı öğrenme sisteminin farklı görünümlerine ihtiyaç duyuyor; her yapay zekâ etkileşimi de bağlama, sınırlara ve anlamlı bir sonraki adıma ihtiyaç duyuyor.",
    solution:
      "Platformu iş akışından dışarı doğru tasarlamak: öğrenme görevlerini, desteği, öğretmen değerlendirmesini ve kurum operasyonlarını ortak ürün temelleriyle bağlamak; yapay zekâyı yalnızca işi daha açık veya kişisel hale getirdiği yere eklemek.",
    capabilities: ["Yapay zekâ", "Web ürünleri", "Dijital sistemler"],
    stack: [],
    theme: "mentora",
    featured: true,
    order: 1,
    overview: [
      {
        id: "product-frame",
        title: "Ürün çerçevesi",
        paragraphs: [
          "Zor olan bir yanıt üretmek değil; öğrencinin o anda neye ihtiyaç duyduğuna, öğretmenin hangi sorumluluğu koruması gerektiğine ve kurumun sistemi yeni bir iş yükü yaratmadan nasıl yöneteceğine karar vermek.",
          "Mentora, eğitim görünümü verilmiş bir sohbet botu olarak değil; birbiriyle bağlantılı farklı aktörleri olan bir okul ürünü olarak şekilleniyor.",
        ],
      },
      {
        id: "current-scope",
        title: "Mevcut kapsam",
        paragraphs: [
          "Bugünkü ürün yönü, çeşitli okul iş akışlarını bilinçli biçimde birbirine bağlanan tek bir sistemde topluyor.",
        ],
        bullets: [
          "Ödevler ve konu anlatımları",
          "Görsel soru desteği ve öğrenci sohbetleri",
          "Öğretmen değerlendirmesi ve iş akışı desteği",
          "Kurum yönetimi",
          "Açık insan denetimine sahip kişiselleştirilmiş öğrenme yolları",
        ],
      },
    ],
    technical: [
      {
        id: "system-boundaries",
        title: "Model seçiminden önce sistem sınırları",
        paragraphs: [
          "Mimari; kimlik, okul bağlamı, yetkiler, öğrenme kayıtları ve denetlenebilir eylemlerle başlıyor. Model sağlayıcıları, alanın merkezi değil bu sınırların arkasındaki değiştirilebilir entegrasyonlar.",
          "Bu tercih; modeller, maliyetler veya politikalar değiştiğinde ürün kararlarının okunabilir kalmasını sağlıyor.",
        ],
      },
      {
        id: "responsible-assistance",
        title: "Görünür devir noktası olan destek",
        paragraphs: [
          "Yapay zekâ çıktısının asıl görevle açık bir ilişkisi ve öğretmen değerlendirmesine uzanan bir yolu olmalı. Deneyim; öğrenmeden sorumlu kişilerin yerini sessizce almak yerine açıklamak, yönlendirmek ve desteklemek için tasarlanıyor.",
        ],
      },
      {
        id: "next",
        title: "Sırada ne var?",
        paragraphs: [
          "Sonraki adımlar; ürün doğrulaması, ilk kurum iş akışının daraltılması ve bu vaka çalışmasındaki yer tutucuların onaylanmış ürün materyalleriyle değiştirilmesi.",
        ],
      },
    ],
    missing: [
      "Onaylanmış ürün ekranları",
      "Doğrulanmış ürün tarihleri",
      "Repository bağlantısı",
      "Canlı ürün bağlantısı",
      "Doğrulanmış sonuç metrikleri",
    ],
  },
  {
    slug: "qr-menu-system",
    title: "QR Menü Sistemi",
    summary:
      "Tekrarlanan operasyonel bir problemden yola çıkıp gerçek kullanıma ulaşan pratik restoran menü sistemi.",
    longSummary:
      "Sistem, restoranların masadan kolayca erişilebilen dijital menülerini günlük güncellemeleri yönetilebilir tutarak sunmasını sağladı.",
    stage: "unspecified",
    stageLabel: "Durum bilgisi bekleniyor",
    role: "Ürün ve full-stack geliştirme",
    problem:
      "Basılı menüler hızla güncelliğini kaybediyor. Fiyatlar, ürün bulunabilirliği ve içerik değişirken güncelleme süreci yavaş ve operasyonel olarak zahmetli kalıyor.",
    solution:
      "Hızlı erişim, okunabilir mobil sunum ve yönetilebilir restoran içeriği etrafında odaklı bir dijital menü akışı geliştirmek.",
    capabilities: ["Web ürünleri", "Dijital sistemler"],
    stack: [],
    theme: "signal",
    featured: true,
    order: 2,
    evidence: [
      {
        value: "84",
        label: "restoran",
        context: "QR menü sistemi 84 restoranda kullanıldı.",
      },
    ],
    overview: [
      {
        id: "proof",
        title: "Operasyon ölçeğinde fayda",
        paragraphs: [
          "En önemli sonuç somut: sistem 84 restoranda kullanıldı. Bu sayı gelir, devamlılık veya güncel faaliyet iddiası değil; doğrulanmış bir kullanım bilgisidir.",
        ],
      },
    ],
    technical: [
      {
        id: "practical-system",
        title: "Önce pratik bir sistem",
        paragraphs: [
          "Ürün sıradan telefonlarda çalışmalı, masada hızla yüklenmeli ve operatörün içerik güncellemesini kolaylaştırmalıydı. Bu kısıtlar özellik sayısını artırmaktan daha önemliydi.",
        ],
      },
      {
        id: "lesson",
        title: "Çıkarım",
        paragraphs: [
          "Dar kapsamlı bir ürün de derin sistem çalışması içerebilir: içerik yapısı, çok kiracılı sınırlar, deployment güvenilirliği, cihaz kısıtları ve saniyeler içinde anlaşılması gereken kullanıcı deneyimi.",
        ],
      },
    ],
    missing: [
      "Ürün ekranları",
      "Güncel proje durumu",
      "Teknik yığın detayları",
      "Doğrulanmış tarihler",
      "Repository bağlantısı",
      "Canlı ürün bağlantısı",
    ],
  },
  {
    slug: "stackon",
    title: "StackON",
    summary:
      "Ürün geliştirme ve seçili müşteri işleri için kurduğum ve yönettiğim yazılım şirketi.",
    longSummary:
      "StackON, yazılım ve ürün geliştirme çalışmalarımın şirket bağlamıdır. İsmin arkasında büyük bir ekip varmış gibi davranmadan uluslararası freelance ve ürün işlerini destekler.",
    stage: "company",
    stageLabel: "Şirket",
    role: "Kurucu ve geliştirici",
    problem:
      "Ürün işleri bazen net teslim, devamlılık ve iş birliği için bir şirket yüzeyine ihtiyaç duyar.",
    solution:
      "Kişisel çalışma pratiğim ve standartlarımla doğrudan bağlantılı, odaklı bir yazılım şirketi yürütmek.",
    capabilities: ["Web ürünleri", "Dijital sistemler", "Otomasyon"],
    stack: [],
    theme: "stackon",
    featured: true,
    order: 3,
    overview: [
      {
        id: "relationship",
        title: "Doğrudan bağlantılı",
        paragraphs: [
          "StackON'u ben kurdum ve yönetiyorum. Büyük bir ajans gibi sunulmuyor; işi kimin yaptığı gizlenmiyor.",
        ],
      },
    ],
    technical: [
      {
        id: "operating-model",
        title: "Çalışma modeli",
        paragraphs: [
          "İş birlikleri probleme göre şekillenir: odaklı bir otomasyon, bir MVP veya daha uzun süreli özel ürün ortaklığı.",
        ],
      },
    ],
    missing: [
      "Onaylanmış StackON marka varlıkları",
      "Doğrulanmış şirket bağlantısı",
      "Şirket geçmişi detayları",
    ],
  },
  {
    slug: "resumeup",
    title: "ResuMeUp",
    summary:
      "ATS odaklı düzenleme ve yönlendirmeli oluşturma akışı etrafında tasarlanan yapay zekâ destekli özgeçmiş aracı.",
    longSummary:
      "Özgeçmiş sihirbazını, yapılandırılmış düzenlemeyi, ATS geri bildirimini ve ön yazı desteğini tek akışta birleştiren ürün yönü.",
    stage: "unspecified",
    stageLabel: "Durum bilgisi bekleniyor",
    role: "Full-stack ürün geliştirme",
    problem:
      "Özgeçmiş araçları içerik yönlendirmesini, biçimlendirmeyi ve ATS geri bildirimini çoğunlukla kopuk adımlara ayırıyor.",
    solution:
      "Yönlendirmeli oluşturma, zengin düzenleme, puanlama ve desteği tek ürün akışında buluşturmak.",
    capabilities: ["Yapay zekâ", "Web ürünleri"],
    stack: [
      "Next.js",
      "TypeScript",
      "Drizzle",
      "Neon",
      "Kinde",
      "TipTap",
      "OpenAI / Gemini",
    ],
    theme: "steel",
    featured: true,
    order: 4,
    overview: [
      {
        id: "flow",
        title: "Tek yönlendirmeli akış",
        paragraphs: [
          "Hedeflenen deneyim; özgeçmiş sihirbazını, TipTap düzenlemesini, ATS puanlamasını ve ön yazı üretimini, modeli ürünün kendisi haline getirmeden bağlıyor.",
        ],
      },
    ],
    technical: [
      {
        id: "stack",
        title: "Bilinen mimari",
        paragraphs: [
          "Bilinen yığın; Next.js ve TypeScript'i, veri için Drizzle ve Neon'u, kimlik için Kinde'ı, düzenleme için TipTap'i ve sağlayıcıdan bağımsız yapay zekâ entegrasyonunu kullanıyor.",
        ],
      },
    ],
    missing: [
      "Güncel durum",
      "Ekranlar",
      "Tarihler",
      "Repository bağlantısı",
      "Canlı ürün bağlantısı",
      "Doğrulanmış sonuçlar",
    ],
  },
  {
    slug: "skillforge",
    title: "SkillForge",
    summary:
      "Node.js, MongoDB ve Vue ile geliştirilen öğrenme yönetim sistemi.",
    longSummary:
      "Öğrenme materyallerini, kullanıcıları ve ilerlemeyi full-stack bir sistemde düzenleyen ürün çalışması.",
    stage: "unspecified",
    stageLabel: "Durum bilgisi bekleniyor",
    role: "Full-stack geliştirme",
    problem:
      "Öğrenme programları; materyal, katılım ve ilerleme için güvenilir bir yapıya ihtiyaç duyar.",
    solution:
      "JavaScript uygulama yığını üzerinde odaklı bir öğrenme yönetim sistemi oluşturmak.",
    capabilities: ["Web ürünleri"],
    stack: ["Node.js", "MongoDB", "Vue"],
    theme: "graphite",
    featured: false,
    order: 5,
    overview: [
      {
        id: "scope",
        title: "Ürün kapsamı",
        paragraphs: [
          "SkillForge; frontend, backend, veri modelleme ve öğrenme ürünü konularında uçtan uca çalışmanın bir örneği olarak yer alıyor.",
        ],
      },
    ],
    technical: [
      {
        id: "known-stack",
        title: "Bilinen yığın",
        paragraphs: [
          "Node.js, MongoDB ve Vue doğrulanmış teknik çerçeveyi oluşturuyor. Daha derin uygulama iddiaları kaynak materyal incelenene kadar paylaşılmıyor.",
        ],
      },
    ],
    missing: [
      "Detaylı açıklama",
      "Özellikler",
      "Tarihler",
      "Ekranlar",
      "Repository bağlantısı",
      "Canlı ürün bağlantısı",
    ],
  },
  {
    slug: "sentora",
    title: "Sentora",
    summary: "SaaS yönelimli bir Linux sunucu izleme projesi.",
    longSummary:
      "Sentora, altyapı görünürlüğünü sürdürülebilir bir izleme ürününün yanıtlaması gereken sorularla birleştiriyor.",
    stage: "unspecified",
    stageLabel: "Durum bilgisi bekleniyor",
    role: "Ürün ve sistem geliştirme",
    problem:
      "Sunucu durumu, sinyaller anlaşılır operasyon kararlarına dönüştüğünde değerlidir.",
    solution:
      "Linux sistem sinyallerini operatörler için anlamlı kılan bir izleme ürünü araştırmak.",
    capabilities: ["Dijital sistemler", "Web ürünleri"],
    stack: ["Linux"],
    theme: "steel",
    featured: false,
    order: 6,
    overview: [
      {
        id: "direction",
        title: "Yön",
        paragraphs: [
          "Proje, metrikleri dashboard süsü olarak kullanmak yerine altyapı bilgisini ürün çerçevesine taşıyor.",
        ],
      },
    ],
    technical: [
      {
        id: "boundary",
        title: "Bilinen sınır",
        paragraphs: [
          "Şimdilik yalnızca Linux izleme ve SaaS yönü doğrulanmış durumda. Mimari ayrıntılar bilinçli olarak geçici tutuluyor.",
        ],
      },
    ],
    missing: [
      "Özellik kapsamı",
      "Mimari",
      "Tarihler",
      "Ekranlar",
      "Repository bağlantısı",
      "Canlı ürün bağlantısı",
    ],
  },
  {
    slug: "taskmon-remotemetrics",
    title: "TaskMon / RemoteMetrics",
    summary:
      "Dağıtık ekiplerin çalışmasını gözetim verisine indirgemeden görünür kılmayı araştıran uzaktan çalışma metrikleri ürünü.",
    longSummary:
      "Projeye özgü yaklaşım, ekip için hangi sinyallerin faydalı olduğunu ve hangilerinin yalnızca gürültü ya da müdahaleci denetim yarattığını sorguluyor.",
    stage: "unspecified",
    stageLabel: "Durum bilgisi bekleniyor",
    role: "Ürün ve full-stack geliştirme",
    problem:
      "Dağıtık ekipler ilerlemeye dair kanıta ihtiyaç duyar; ancak basit izleme yöntemleri güveni zedeleyip işi yanlış temsil edebilir.",
    solution:
      "Görevler ve sonuçlar etrafında faydalı, sınırlı uzaktan çalışma sinyallerini araştırmak.",
    capabilities: ["Web ürünleri", "Dijital sistemler"],
    stack: [],
    theme: "signal",
    featured: false,
    order: 7,
    overview: [
      {
        id: "principle",
        title: "Mesafe işler, veri kanıtlar.",
        paragraphs: [
          "Bu, kişisel site sloganı değil projeye özgü bir ifade. Faydalı kanıt ile müdahaleci ölçüm arasındaki ürün gerilimini çerçeveliyor.",
        ],
      },
    ],
    technical: [
      {
        id: "guardrail",
        title: "Bir ürün ilkesi",
        paragraphs: [
          "Metrikler bir kararı desteklemeli. Tanımlı karar olmadan veri toplamak maliyet, güvensizlik ve yanıltıcı kesinlik üretir.",
        ],
      },
    ],
    missing: [
      "Nihai proje adı",
      "Güncel durum",
      "Özellik kapsamı",
      "Teknik yığın",
      "Tarihler",
      "Ekranlar",
      "Bağlantılar",
    ],
  },
  {
    slug: "vaultgate",
    title: "VaultGate",
    summary:
      "Hassas yapılandırma erişimini açık ve kontrol edilebilir kılmaya odaklanan secrets gateway projesi.",
    longSummary:
      "VaultGate, secrets yönetimine sistem sınırı olarak yaklaşıyor: kimlik, kontrollü erişim, denetlenebilirlik ve güvenli uygulama entegrasyonu.",
    stage: "unspecified",
    stageLabel: "Durum bilgisi bekleniyor",
    role: "Sistem ve backend geliştirme",
    problem:
      "Erişim bilinçli bir sınırla yönetilmediğinde secrets; ortam dosyalarına, pipeline'lara, loglara ve geliştirici makinelerine kolayca yayılır.",
    solution:
      "Uygulamaların secrets erişimini kontrollü biçimde merkezileştiren bir gateway yaklaşımını araştırmak.",
    capabilities: ["Dijital sistemler", "Otomasyon"],
    stack: [],
    theme: "vault",
    featured: false,
    order: 8,
    overview: [
      {
        id: "boundary",
        title: "Bilinçli bir sınır",
        paragraphs: [
          "Ürün fikri, dekoratif bir kasa arayüzünü değil erişim politikasını, kimliği ve denetlenebilirliği merkeze alıyor.",
        ],
      },
    ],
    technical: [
      {
        id: "unknowns",
        title: "Açık mimari sorular",
        paragraphs: [
          "Tehdit modeli, anahtar yaşam döngüsü ve uygulama ayrıntıları doğrulanana kadar kamuya açık vaka çalışması bilinçli olarak dar tutuluyor.",
        ],
      },
    ],
    missing: [
      "Mimari detayları",
      "Tehdit modeli",
      "Tarihler",
      "Ekranlar",
      "Repository bağlantısı",
      "Canlı ürün bağlantısı",
    ],
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
