/* KOMETA — static bilingual site. Content strings are "ID|EN". Edit the DATA section to update content. */
let L='id';try{L=localStorage.getItem('kl')||'id'}catch(e){}
const T=s=>(s.split('|')[L==='id'?0:1])??'';
const $=(s,r=document)=>r.querySelector(s);
const PH=`[Perlu dikonfirmasi|To be confirmed]`;
/* ================= DATA ================= */
const NAV=[
['','Beranda|Home'],
['about','Tentang KOMETA|About KOMETA'],
['eco','Ekosistem|Ecosystem'],
['invest','Proyek|Projects'],
['mart','KOMETA Mart|KOMETA Mart'],
['partner','Kemitraan|Partnership']
];
const SECT=[
['Agriculture|Agriculture','Pertanian tanaman pangan dan hortikultura.|Food crops and horticulture.','Peningkatan produktivitas, kualitas lahan, pasca-panen.|Productivity, land quality, post-harvest.','Pendampingan, informasi komoditas, konektivitas pasar.|Advisory, commodity information, market connectivity.'],
['Plantation|Plantation','Komoditas perkebunan skala bisnis.|Business-scale plantation commodities.','Pengembangan lahan, hilirisasi, rantai pasok.|Land development, downstreaming, supply chain.','Studi kelayakan, kemitraan pengembangan, intelijen aset.|Feasibility studies, development partnerships, asset intelligence.'],
['Aquaculture|Aquaculture','Budidaya perikanan air tawar, payau, dan laut.|Freshwater, brackish and marine aquaculture.','Manajemen budidaya, pakan, pemasaran hasil.|Culture management, feed, product marketing.','Pengembangan proyek, pemantauan berbasis data.|Project development, data-based monitoring.'],
['Fisheries|Fisheries','Perikanan tangkap dan rantai nilainya.|Capture fisheries and their value chain.','Penanganan hasil tangkap, logistik, akses pasar.|Catch handling, logistics, market access.','Konektivitas pasar, informasi komoditas.|Market connectivity, commodity information.'],
['Livestock|Livestock','Peternakan dan produk turunannya.|Livestock and derived products.','Pakan, kesehatan ternak, pengolahan.|Feed, animal health, processing.','Pengembangan proyek, kemitraan industri.|Project development, industry partnerships.']];
const x=(...a)=>a;
const PROG=[
['Land Intelligence|Land Intelligence','Pemetaan dan analisis potensi lahan serta aset.|Mapping and analysis of land and asset potential.','Informasi lahan terstruktur untuk keputusan pengembangan.|Structured land information for development decisions.','Pemilik lahan, pemerintah, investor.|Landowners, government, investors.','Inventarisasi lahan, pemetaan, penilaian kesesuaian komoditas.|Land inventory, mapping, commodity suitability assessment.','Basis data lahan dan peluang proyek yang lebih jelas.|A land database and clearer project opportunities.','Semua sektor|All sectors'],
['Farmer Development|Farmer Development','Penguatan kapasitas petani dan kelompok tani.|Capacity building for farmers and farmer groups.','Meningkatkan keterampilan dan akses ke jejaring bisnis.|Improve skills and access to business networks.','Petani, kelompok tani, organisasi petani.|Farmers, farmer groups, farmer organizations.','Pelatihan, pendampingan, penghubungan ke pembeli.|Training, mentoring, buyer linkage.','Kapasitas usaha tani yang lebih kuat.|Stronger farm business capacity.','Pertanian, Perkebunan, Peternakan|Agriculture, Plantation, Livestock'],
['Soil Restoration|Soil Restoration','Pemulihan kesehatan tanah dan lahan.|Restoring soil and land health.','Memulihkan kesuburan untuk produksi berkelanjutan.|Restore fertility for sustainable production.','Petani, pemilik lahan, peneliti.|Farmers, landowners, researchers.','Analisis tanah, praktik regeneratif, uji coba lapangan.|Soil analysis, regenerative practices, field trials.','Lahan lebih produktif dan berkelanjutan.|More productive, sustainable land.','Pertanian, Perkebunan|Agriculture, Plantation'],
['Smart Farming|Smart Farming','Penerapan teknologi digital pada budidaya.|Applying digital technology to production.','Efisiensi dan keputusan berbasis data.|Efficiency and data-driven decisions.','Petani, perusahaan, mitra teknologi.|Farmers, companies, technology partners.','Sensor, analitik, uji coba teknologi.|Sensors, analytics, technology pilots.','Praktik produksi yang lebih terukur.|More measurable production practices.','Semua sektor|All sectors'],
['Commodity Development|Commodity Development','Pengembangan komoditas dan nilai tambahnya.|Developing commodities and their added value.','Mengembangkan komoditas unggulan dan pengolahan.|Develop priority commodities and processing.','Produsen, industri, pemerintah.|Producers, industry, government.','Kajian komoditas, standar mutu, pengolahan.|Commodity studies, quality standards, processing.','Nilai tambah komoditas meningkat.|Higher commodity value-add.','Semua sektor|All sectors'],
['Market & Supply Chain|Market & Supply Chain','Integrasi pasar dan rantai pasok.|Integrating markets and supply chains.','Menghubungkan produsen dengan pembeli dan distributor.|Connect producers with buyers and distributors.','Produsen, pembeli, distributor.|Producers, buyers, distributors.','Pemetaan rantai pasok, logistik, kemitraan dagang.|Supply chain mapping, logistics, trade partnerships.','Akses pasar dan visibilitas rantai pasok lebih baik.|Better market access and supply chain visibility.','Semua sektor|All sectors'],
['Cooperative & Financing|Cooperative & Financing','Penguatan koperasi dan akses pembiayaan.|Strengthening cooperatives and access to financing.','Memperkuat kelembagaan dan menghubungkan pembiayaan.|Strengthen institutions and connect financing.','Koperasi, petani, lembaga keuangan.|Cooperatives, farmers, financial institutions.','Penguatan kelembagaan, penyusunan proposal, fasilitasi.|Institutional strengthening, proposal preparation, facilitation.','Kesiapan pembiayaan lebih baik.|Improved financing readiness.','Semua sektor|All sectors'],
['Research & Partnership|Research & Partnership','Kolaborasi riset dengan perguruan tinggi dan lembaga riset.|Research collaboration with universities and institutes.','Mengubah hasil riset menjadi penerapan lapangan.|Turn research into field application.','Universitas, lembaga riset, industri.|Universities, research institutes, industry.','Riset bersama, uji lapangan, publikasi.|Joint research, field trials, publications.','Inovasi yang dapat diterapkan di lapangan.|Field-applicable innovation.','Semua sektor|All sectors']];
const PF=['Gambaran Umum|Overview','Tujuan Strategis|Strategic Objectives','Target Peserta|Target Participants','Kegiatan Utama|Key Activities','Hasil Pengembangan yang Diharapkan|Expected Development Outcomes','Sektor Terkait|Related Sectors'];
const ECO=[
['Land & Asset Intelligence|Land & Asset Intelligence','KOMETA Land Intelligence untuk pemetaan dan analisis potensi lahan, pemantauan melalui data spasial dan satelit, perencanaan agroforestry, pengelolaan vegetasi dan kalender tanam, inventarisasi aset, serta dashboard untuk memantau kinerja lahan dan wilayah.|KOMETA Land Intelligence for land mapping and potential analysis, spatial and satellite monitoring, agroforestry planning, vegetation and planting calendar management, asset inventory, and dashboards for monitoring land and regional performance.'],
['People & Business Development|People & Business Development','Penguatan petani, kelompok tani, koperasi, UMKM, dan komunitas melalui pendampingan, pengembangan kapasitas, akses pembiayaan, serta penciptaan peluang usaha berbasis potensi lokal.|Empowering farmers, farmer groups, cooperatives, MSMEs, and communities through mentoring, capacity building, financing access, and business opportunities based on local potential.'],
['Production & Smart Farming|Production & Smart Farming','Pengembangan produksi pertanian dan perikanan melalui praktik budidaya cerdas, teknologi sensor dan IoT, pengelolaan input, pemantauan produktivitas, serta integrasi data produksi.|Developing agricultural and fisheries production through smart cultivation, sensor and IoT technologies, input management, productivity monitoring, and integrated production data.'],
['Processing & Industrial Development|Processing & Industrial Development','Pengembangan pascapanen, pengolahan hasil, industri berbasis komoditas, pemanfaatan limbah, dan hilirisasi untuk meningkatkan nilai tambah serta efisiensi sumber daya.|Developing post-harvest handling, processing, commodity-based industries, waste utilization, and downstream industries to increase value and resource efficiency.'],
['Market & Supply Chain|Market & Supply Chain','Integrasi produsen, koperasi, pengolah, distributor, dan pembeli melalui informasi pasar, perdagangan digital, logistik, ketertelusuran produk, serta manajemen rantai pasok.|Connecting producers, cooperatives, processors, distributors, and buyers through market intelligence, digital commerce, logistics, product traceability, and supply chain management.'],
['Sustainable Agromaritime Value|Sustainable Agromaritime Value','Membangun nilai ekonomi agromaritim jangka panjang melalui pemanfaatan sumber daya berkelanjutan, ekonomi sirkular, kolaborasi lintas sektor, investasi, dan pengembangan masyarakat.|Building long-term agromaritime economic value through sustainable resource utilization, circular economy, cross-sector collaboration, investment, and community development.']
];
const ENAB=['Modal|Capital','Teknologi|Technology','Riset|Research','Kemitraan|Partnerships'];
const AUD=[['Investor|Investors','Peluang proyek agromaritim terstruktur.|Structured agromaritime project opportunities.','invest','Lihat Peluang|View Opportunities'],['Pemerintah|Government','Kolaborasi pengembangan wilayah dan sektor.|Regional and sector development collaboration.','partner','Kolaborasi|Collaborate'],['Perusahaan Agromaritim & Industri|Agromaritime & Industrial Companies','Kemitraan produksi, pengolahan, dan pasar.|Production, processing and market partnerships.','partner','Jajaki Kemitraan|Explore Partnership'],['Petani & Organisasi Petani|Farmers & Farmer Organizations','Pengembangan kapasitas dan akses pasar.|Capacity development and market access.','programs','Lihat Program|View Programs'],['Universitas & Lembaga Riset|Universities & Research Institutions','Riset bersama dan penerapan lapangan.|Joint research and field application.','partner','Ajak Riset|Research with us'],['Pemilik Lahan & Aset|Landowners & Asset Owners','Menilai dan mengembangkan potensi aset.|Assess and develop asset potential.','contact','Hubungi Kami|Contact Us'],['Mitra Internasional|International Partners','Kemitraan global lintas sektor.|Cross-sector global partnership.','contact','Hubungi Kami|Contact Us']];
const TECH=[['AI|AI'],['GIS|GIS'],['IoT|IoT'],['Data Intelligence|Data Intelligence'],['Digital Agriculture|Digital Agriculture'],['Supply Chain Intelligence|Supply Chain Intelligence']];
const ROAD=[
['Fase 1 — Fondasi Digital|Phase 1 — Digital Foundation',['Basis data anggota & pemangku kepentingan|Member & stakeholder database','Manajemen bisnis & proyek|Business & project management','Informasi dasar aset & lahan|Basic asset & land information','Informasi komoditas|Commodity information','Arsitektur data terpusat|Centralized data architecture']],
['Fase 2 — Intelijen & Integrasi|Phase 2 — Intelligence & Integration',['KOMETA Land Intelligence|KOMETA Land Intelligence','Analitik berbantuan AI|AI-assisted analytics','Integrasi IoT|IoT integration','Visibilitas rantai pasok|Supply chain visibility','Informasi koperasi & pembiayaan|Cooperative & financing information','Integrasi marketplace|Marketplace integration']],
['Fase 3 — Ekosistem Agromaritim Terhubung|Phase 3 — Connected Agromaritime Ecosystem',['Ekosistem digital terintegrasi|Integrated digital ecosystem','Analitik lanjutan|Advanced analytics','Integrasi lintas sektor|Cross-sector integration','Integrasi API & enterprise|API & enterprise integration','Ekosistem nasional & internasional yang skalabel|Scalable national & international ecosystem']]];
const PART=['Investasi|Investment','Kolaborasi Pemerintah|Government Collaboration','Kemitraan Industri|Industry Partnership','Pengembangan Petani|Farmer Development','Pengembangan Lahan|Land Development','Kolaborasi Riset|Research Collaboration','Kemitraan Global|Global Partnership'];
const INS=['Wawasan Pertanian & Komoditas|Agriculture & Commodity Insights','Teknologi & Inovasi|Technology & Innovation','Pengembangan Agromaritim|Agromaritime Development','Perspektif Investasi|Investment Perspectives','Riset & Publikasi|Research & Publications','Kabar KOMETA|KOMETA Updates'];
const ST={op:'Operasional|Operational',dev:'Dalam Pengembangan|In Development',opp:'Peluang Investasi|Investment Opportunity',exp:'Sedang Dieksplorasi|Under Exploration'};
/* PLACEHOLDER projects — replace with verified, approved data only */
const PROJ=[
{id:'p1',n:'Pengembangan Jagung Terintegrasi|Integrated Corn Development',loc:'Kalimantan Barat|West Kalimantan',sec:0,st:'exp',d:[
'Pengembangan ekosistem jagung dari budidaya hingga pascapanen, pengolahan, dan pemasaran. Fokusnya adalah membangun rantai nilai yang terintegrasi dan berkelanjutan.|Development of an integrated corn ecosystem covering cultivation, post-harvest handling, processing, and marketing.',
'Kalimantan Barat, Indonesia.|West Kalimantan, Indonesia.',
'Pertanian — komoditas utama jagung. Varietas, kesesuaian agroklimat, dan spesifikasi hasil akan ditentukan melalui kajian teknis.|Agriculture — corn as the primary commodity. Varieties, agroclimatic suitability, and product specifications are subject to technical assessment.',
'Luas lahan, status penguasaan, kesesuaian tanah, sumber air, akses jalan, dan aset pendukung: TBC melalui verifikasi lapangan dan pemeriksaan dokumen.|Land area, tenure, soil suitability, water sources, road access, and supporting assets: TBC pending field verification and document review.',
'Pengembangan dapat mencakup pemetaan lahan, kemitraan petani, penyediaan sarana produksi, mekanisasi, pendampingan budidaya, pengeringan, penyimpanan, dan pengolahan jagung.|Development may include land mapping, farmer partnerships, production inputs, mechanization, cultivation support, drying, storage, and corn processing.',
'Model yang dijajaki meliputi kemitraan petani atau koperasi, agregasi hasil panen, jasa pascapanen, penjualan komoditas, serta kerja sama dengan industri pengguna jagung. Skema komersial: TBC.|Models under exploration include farmer or cooperative partnerships, harvest aggregation, post-harvest services, commodity sales, and cooperation with corn-consuming industries. Commercial terms: TBC.',
'Kebutuhan potensial meliputi alat pertanian, mesin panen, fasilitas pengeringan, silo atau gudang, sarana pengangkutan, dan fasilitas pengolahan. Spesifikasi dan kapasitas: TBC.|Potential requirements include agricultural machinery, harvesting equipment, drying facilities, silos or warehouses, transport, and processing facilities. Specifications and capacity: TBC.',
'Pemanfaatan teknologi untuk pemetaan lahan, pencatatan budidaya, pemantauan produksi, data panen, manajemen persediaan, dan ketertelusuran rantai pasok.|Technology may support land mapping, cultivation records, production monitoring, harvest data, inventory management, and supply-chain traceability.',
'Tahap saat ini: penjajakan. Tahapan berikutnya mencakup verifikasi lahan, studi kelayakan, pemetaan petani dan mitra, desain teknis, serta penyusunan rencana implementasi.|Current stage: exploration. Next steps include land verification, feasibility studies, farmer and partner mapping, technical design, and implementation planning.',
'Peluang kemitraan terbuka untuk pemilik atau pengelola lahan, petani, koperasi, investor, penyedia teknologi, pengolah, dan calon offtaker. Nilai investasi, pembagian peran, dan proyeksi finansial: TBC setelah studi kelayakan.|Partnership opportunities may involve landowners or managers, farmers, cooperatives, investors, technology providers, processors, and prospective offtakers. Investment value, roles, and financial projections: TBC following feasibility assessment.',
'Informasi lebih lanjut dan penjajakan kemitraan dapat diajukan melalui halaman Contact KOMETA. Nama mitra, PIC, dan kanal komunikasi proyek: TBC.|Further information and partnership inquiries can be submitted through the KOMETA Contact page. Project partners, contact persons, and communication channels: TBC.'
]},
{id:'p2',n:'Pengembangan Ekosistem Beras Terintegrasi|Integrated Rice Ecosystem Development',loc:'Gorontalo|Gorontalo, Indonesia',sec:0,st:'exp',d:[
'Pengembangan ekosistem beras yang menghubungkan produksi padi, penanganan pascapanen, penggilingan, penyimpanan, dan distribusi.|Development of a rice ecosystem connecting paddy production, post-harvest handling, milling, storage, and distribution.',
'Gorontalo, Indonesia.|Gorontalo, Indonesia.',
'Pertanian — komoditas padi dan beras. Varietas, kalender tanam, dan spesifikasi produk: TBC berdasarkan kajian setempat.|Agriculture — paddy and rice. Varieties, planting calendar, and product specifications: TBC based on local assessment.',
'Luas dan lokasi lahan, status legal, irigasi, kondisi tanah, serta aset pascapanen yang tersedia: TBC melalui pemetaan dan verifikasi.|Land area and location, legal status, irrigation, soil conditions, and available post-harvest assets: TBC pending mapping and verification.',
'Konsep pengembangan mencakup peningkatan produktivitas budidaya, pendampingan petani, mekanisasi, pengeringan gabah, penggilingan, penyimpanan beras, pengemasan, dan akses pasar.|The development concept includes improved cultivation productivity, farmer support, mechanization, paddy drying, milling, rice storage, packaging, and market access.',
'Model bisnis yang dijajaki meliputi kemitraan petani dan koperasi, pembelian atau agregasi gabah, jasa penggilingan, distribusi beras, serta kerja sama dengan pembeli institusional. Persyaratan komersial: TBC.|Business models under exploration include farmer and cooperative partnerships, paddy procurement or aggregation, milling services, rice distribution, and institutional buyer partnerships. Commercial terms: TBC.',
'Kebutuhan potensial meliputi sarana irigasi, alat pertanian, mesin pengering, rice milling unit, gudang, alat pengemasan, dan transportasi. Kapasitas dan spesifikasi: TBC.|Potential requirements include irrigation facilities, agricultural machinery, dryers, rice milling units, warehouses, packaging equipment, and transport. Capacity and specifications: TBC.',
'Teknologi dapat digunakan untuk pencatatan produksi, pemantauan lahan dan irigasi, pengelolaan stok, pengendalian mutu, serta ketertelusuran gabah dan beras.|Technology may support production records, land and irrigation monitoring, inventory management, quality control, and paddy and rice traceability.',
'Tahap saat ini: penjajakan. Berikutnya adalah verifikasi lokasi dan petani, kajian teknis dan pasar, perancangan fasilitas pascapanen, serta penyusunan studi kelayakan.|Current stage: exploration. Next steps include location and farmer verification, technical and market assessment, post-harvest facility design, and feasibility studies.',
'Calon mitra mencakup petani, kelompok tani, koperasi, penggilingan, investor, penyedia teknologi, distributor, dan pembeli. Nilai investasi, struktur pembiayaan, dan proyeksi hasil: TBC.|Potential partners include farmers, farmer groups, cooperatives, mills, investors, technology providers, distributors, and buyers. Investment value, financing structure, and projected returns: TBC.',
'Permintaan informasi dan penjajakan kerja sama dapat disampaikan melalui halaman Contact KOMETA. Daftar mitra dan PIC proyek: TBC.|Information requests and partnership inquiries can be submitted through the KOMETA Contact page. Project partner list and contact persons: TBC.'
]},
{id:'p3',n:'Pengembangan Perkebunan dan Hilirisasi Sawit|Oil Palm Plantation and Downstream Development',loc:'Riau|Riau, Indonesia',sec:1,st:'exp',d:[
'Penjajakan pengembangan perkebunan kelapa sawit dan rantai nilai turunannya, dari pengelolaan kebun dan produktivitas hingga pengumpulan hasil dan peluang hilirisasi.|Exploration of oil palm plantation development and its downstream value chain, from plantation management and productivity to harvest aggregation and downstream opportunities.',
'Riau, Indonesia.|Riau, Indonesia.',
'Perkebunan — komoditas kelapa sawit, termasuk tandan buah segar (TBS) dan potensi produk turunannya.|Plantation — oil palm, including fresh fruit bunches (FFB) and potential derivative products.',
'Luas kebun, lokasi, kesesuaian lahan, status hak atau penguasaan, perizinan, umur tanaman, dan kondisi produktivitas: TBC melalui pemeriksaan dokumen dan verifikasi lapangan.|Plantation area, location, land suitability, tenure, permits, tree age, and productivity condition: TBC pending document review and field verification.',
'Konsep pengembangan dapat mencakup evaluasi kebun, peningkatan praktik budidaya, peremajaan bila diperlukan, kemitraan pekebun, pengumpulan TBS, penguatan logistik, dan penjajakan pengolahan serta hilirisasi.|The development concept may include plantation assessment, improved cultivation practices, replanting where appropriate, smallholder partnerships, FFB aggregation, logistics improvement, and exploration of processing and downstream activities.',
'Model bisnis yang dijajaki meliputi pengelolaan atau kemitraan kebun, pendampingan pekebun, agregasi TBS, jasa logistik, dan kerja sama dengan pabrik pengolahan. Struktur komersial: TBC.|Models under exploration include plantation management or partnerships, smallholder support, FFB aggregation, logistics services, and cooperation with processing mills. Commercial structure: TBC.',
'Kebutuhan potensial meliputi akses kebun, jalan produksi, alat perkebunan, tempat pengumpulan TBS, kendaraan angkut, fasilitas pendukung, dan kemungkinan fasilitas pengolahan. Kebutuhan aktual: TBC.|Potential requirements include plantation access, production roads, plantation equipment, FFB collection points, transport vehicles, supporting facilities, and possible processing facilities. Actual requirements: TBC.',
'Teknologi dapat mendukung pemetaan blok kebun, pencatatan kegiatan dan hasil panen, pemantauan produktivitas, pengelolaan armada, serta ketertelusuran pasokan.|Technology may support plantation block mapping, activity and harvest records, productivity monitoring, fleet management, and supply traceability.',
'Tahap saat ini: penjajakan. Tahapan berikutnya meliputi verifikasi legal dan teknis kebun, evaluasi produktivitas, kajian pasar dan pabrik, serta studi kelayakan pengembangan.|Current stage: exploration. Next steps include legal and technical plantation verification, productivity assessment, mill and market assessment, and development feasibility studies.',
'Calon mitra meliputi pemilik atau pengelola kebun, pekebun, koperasi, perusahaan perkebunan, pabrik kelapa sawit, investor, dan penyedia teknologi. Luas pengembangan, kebutuhan modal, dan skema bagi hasil: TBC.|Potential partners include plantation owners or managers, smallholders, cooperatives, plantation companies, palm oil mills, investors, and technology providers. Development area, capital requirements, and profit-sharing structure: TBC.',
'Informasi dan penjajakan kemitraan dapat diajukan melalui halaman Contact KOMETA. Identitas mitra, PIC, dan detail aset: TBC setelah verifikasi.|Information and partnership inquiries can be submitted through the KOMETA Contact page. Partner identities, contact persons, and asset details: TBC pending verification.'
]},
{id:'p4',n:'Pengembangan Peternakan Terintegrasi|Integrated Livestock Development',loc:'Cidokom, Bogor, Jawa Barat|Cidokom, Bogor, West Java',sec:4,st:'exp',d:[
'Penjajakan fasilitas peternakan terintegrasi yang menghubungkan pengelolaan ternak, pakan, kesehatan hewan, operasional kandang, pengolahan limbah, dan pemasaran.|Exploration of an integrated livestock facility connecting animal management, feed, animal health, housing operations, waste management, and marketing.',
'Cidokom, Bogor, Jawa Barat, Indonesia.|Cidokom, Bogor, West Java, Indonesia.',
'Peternakan — jenis ternak, skala populasi, dan orientasi produksi akan ditetapkan melalui kajian teknis dan pasar.|Livestock — animal species, herd size, and production focus will be determined through technical and market assessment.',
'Luas dan status lahan, kondisi akses, ketersediaan air, daya dukung lingkungan, fasilitas yang tersedia, dan kapasitas kandang: TBC melalui verifikasi lokasi.|Land area and status, access conditions, water availability, environmental carrying capacity, existing facilities, and housing capacity: TBC pending site verification.',
'Konsep pengembangan meliputi desain fasilitas peternakan, pengadaan dan pemeliharaan ternak, manajemen pakan, layanan kesehatan hewan, biosekuriti, pengelolaan limbah, serta penjualan hasil peternakan.|The development concept includes livestock facility design, animal sourcing and care, feed management, veterinary services, biosecurity, waste management, and livestock product sales.',
'Model bisnis yang dijajaki dapat mencakup operasional peternakan, kemitraan peternak, penyediaan pakan, pembibitan atau penggemukan sesuai hasil kajian, serta kerja sama penjualan dengan pembeli. Skema: TBC.|Potential business models include farm operations, livestock-raiser partnerships, feed supply, breeding or fattening subject to assessment, and sales partnerships with buyers. Structure: TBC.',
'Kebutuhan potensial meliputi kandang, tempat pakan dan minum, gudang pakan, fasilitas karantina, area kesehatan hewan, pengolahan limbah, air bersih, dan akses kendaraan. Spesifikasi dan kapasitas: TBC.|Potential requirements include housing, feeding and watering systems, feed storage, quarantine facilities, animal health areas, waste treatment, clean water, and vehicle access. Specifications and capacity: TBC.',
'Teknologi dapat diterapkan untuk pencatatan populasi dan kesehatan ternak, pemantauan konsumsi pakan, pengelolaan persediaan, pemantauan lingkungan kandang, dan pelacakan distribusi.|Technology may support animal population and health records, feed consumption monitoring, inventory management, housing environment monitoring, and distribution tracking.',
'Tahap saat ini: penjajakan. Tahapan berikutnya mencakup verifikasi lahan, penentuan jenis ternak, desain fasilitas, kajian lingkungan dan kesehatan hewan, studi kelayakan, serta rencana operasional.|Current stage: exploration. Next steps include land verification, livestock selection, facility design, environmental and animal-health assessment, feasibility study, and operating plan.',
'Calon mitra meliputi pemilik lahan, operator peternakan, peternak, pemasok pakan, tenaga kesehatan hewan, investor, pengolah, dan pembeli. Kebutuhan investasi, kapasitas, dan struktur kemitraan: TBC.|Potential partners include landowners, livestock operators, farmers, feed suppliers, animal-health professionals, investors, processors, and buyers. Investment requirements, capacity, and partnership structure: TBC.',
'Informasi dan penjajakan kerja sama dapat disampaikan melalui halaman Contact KOMETA. Nama operator, mitra, PIC, dan detail fasilitas: TBC setelah verifikasi.|Information and partnership inquiries can be submitted through the KOMETA Contact page. Operator, partner, contact person, and facility details: TBC pending verification.'
]}];
const PD=['Gambaran Proyek|Project Overview','Lokasi|Location','Sektor & Komoditas|Sector & Commodity','Potensi Lahan & Aset|Land & Asset Potential','Konsep Pengembangan|Development Concept','Model Bisnis|Business Model','Kebutuhan Infrastruktur|Infrastructure Requirements','Integrasi Teknologi|Technology Integration','Tahap Pengembangan|Development Stage','Struktur Investasi / Kemitraan (jika terverifikasi)|Investment / Partnership Structure (if verified)','Kontak & Permintaan Informasi|Contact & Request Information'];
/* ================= UI ================= */
const ph=()=>`<span class="ph-t">${T(PH)}</span>`;
const sec=(id,ey,ti,body,cls='')=>`<section class="sec ${cls}" id="${id}"><div class="w rv">${ey?`<p class="ey">${T(ey)}</p>`:''}<h2>${T(ti)}</h2>${body}</div></section>`;
const head=(ti,su)=>`<header class="ph"><div class="w"><h1>${T(ti)}</h1><p>${T(su)}</p></div></header>`;
const btn=(h,l,c='')=>`<a class="btn ${c}" href="#/${h}">${T(l)}</a>`;
const hero=()=>`<section class="hero"><div class="w"><p class="ey">${T('Ekosistem Agromaritim Terintegrasi|Integrated Agromaritime Ecosystem')}</p><h1>${T('Membangun Masa Depan Agromaritim yang Terintegrasi.|Building an Integrated Future for Agromaritime.')}</h1><p>${T('KOMETA menghubungkan lahan, manusia, teknologi, modal, produksi, dan pasar dalam satu ekosistem agromaritim terintegrasi.|KOMETA connects land, people, technology, capital, production, and markets into one integrated agromaritime ecosystem.')}</p><div class="row">${btn('eco','Jelajahi Ekosistem Kami|Explore Our Ecosystem')}${btn('partner','Jadilah Mitra|Become a Partner','o')}</div></div></section>`;
const intro=()=>sec('intro','Tentang|About','Lebih dari Pertanian. Membangun Ekosistem Agromaritim Terintegrasi.|Beyond Agriculture. Building an Integrated Agromaritime Ecosystem.',`<p class="lead">${T('KOMETA memadukan pengembangan agromaritim, teknologi, fasilitasi investasi, dan integrasi pasar. Kami menghubungkan lahan dan aset, petani dan pelaku usaha, teknologi dan intelijen, modal dan investasi, produksi dan pengolahan, serta pasar dan rantai pasok.|KOMETA combines agromaritime development, technology, investment facilitation and market integration. We connect land and assets, farmers and businesses, technology and intelligence, capital and investment, production and processing, and markets and supply chains.')}</p>`);
const aud=()=>sec('aud','Audiens|Audiences','Temukan Peran Anda dalam Ekosistem KOMETA|Find Your Place in the KOMETA Ecosystem',`<div class="grid">${AUD.map((a,i)=>`<a class="card" href="#/${a[2]}"><span class="num">0${i+1}</span><h3>${T(a[0])}</h3><p>${T(a[1])}</p><p><b>${T(a[3])} →</b></p></a>`).join('')}</div>`,'n');
const eco=()=>{const n=ECO.length;return sec('eco','Ekosistem|Ecosystem','Ekosistem KOMETA|The KOMETA Ecosystem',`<p class="lead eco-lead">${T('Enam pilar yang saling terhubung untuk membangun rantai nilai agromaritim dari lahan hingga pasar.|Six connected pillars building an agromaritime value chain from land to market.')}</p><div class="eco-layout"><div class="ring" id="ring"><svg viewBox="0 0 100 100" aria-hidden="true">${ECO.map((_,i)=>{const a=i/n*6.283-1.5708;return`<line x1="50" y1="50" x2="${50+38*Math.cos(a)}" y2="${50+38*Math.sin(a)}"/>`}).join('')}</svg><div class="hub">KOMETA</div>${ECO.map((e,i)=>{const a=i/n*6.283-1.5708;return`<button class="node" data-i="${i}" aria-pressed="${i===0?'true':'false'}" style="left:${50+38*Math.cos(a)}%;top:${50+38*Math.sin(a)}%">${T(e[0])}</button>`}).join('')}</div><div class="eco-detail"><p class="ey">${T('PILAR EKOSISTEM|ECOSYSTEM PILLAR')}</p><div id="eco-d" aria-live="polite"><b>${T(ECO[0][0])}</b><p>${T(ECO[0][1])}</p></div><p class="eco-hint">${T('Pilih pilar lain untuk menjelajahi hubungan dan perannya dalam ekosistem KOMETA.|Select another pillar to explore its role in the KOMETA ecosystem.')}</p></div></div><div class="chips" aria-label="${T('Pendukung lintas sektor|Cross-cutting enablers')}">${ENAB.map(e=>`<span>${T(e)}</span>`).join('')}</div>`,'s')};
const sectors=(full)=>{
const names=['Agriculture','Plantation','Aquaculture','Fisheries','Livestock'];
return sec('sectors','Platform Sektor|Sector Platforms','Lima Sektor Pengembangan KOMETA|Five KOMETA Development Sectors',
`<p class="lead">${T('Pilih sektor untuk melihat pendekatan pengembangan, KOMETA Land Intelligence, teknologi, dan peluang integrasinya.|Select a sector to explore its development approach, KOMETA Land Intelligence, technology and integration opportunities.')}</p>
<div class="sector-list">${SECT.map((s,i)=>`<a class="sector-row" href="#/sectors/${i}">
<span class="sector-number">0${i+1}</span>
<span class="sector-name"><strong>KOMETA ${T(s[0])}</strong><small>${T(s[1])}</small></span>
<span class="sector-arrow" aria-hidden="true">↗</span>
</a>`).join('')}</div>
${full?'':`<p>${btn('eco','Jelajahi Ekosistem|Explore Ecosystem','d')}</p>`}`,'n')
};
const progs=()=>sec('programs','Program|Programs','Program Pengembangan Inti|Core Development Programs',`<div class="grid">${PROG.map((p,i)=>`<a class="card" href="#/programs/${i+1}"><span class="num">0${i+1}</span><h3>${T(p[0])}</h3><p>${T(p[1])}</p></a>`).join('')}</div><div class="note">${T('Program disajikan sebagai area pengembangan; tidak semua program telah beroperasi penuh.|Programs are presented as development areas; not every program is fully operational.')}</div>`,'s');
const progDetail=i=>{const p=PROG[i-1];if(!p)return nf();return head(p[0],p[1])+`<div class="w det" style="padding:30px 20px">${PF.map((f,k)=>`<section><h3>${T(f)}</h3><p>${T(p[k+1])}</p></section>`).join('')}<p>${btn('programs','← Semua Program|← All Programs','d')} ${btn('contact','Hubungi Kami|Contact Us')}</p></div>`};
const card=p=>`<a class="card" href="#/invest/${p.id}"><span class="tag ${p.st}">${T(ST[p.st])}</span><span class="tag">${T(SECT[p.sec][0])}</span><h3 style="margin-top:12px">${T(p.n)}</h3><p>📍 ${T(p.loc)}</p><p>${T('Ringkasan dan persyaratan kemitraan: |Overview and partnership requirements: ')}${ph()}</p><p><b>${T('Pelajari Lebih Lanjut|Learn More')} →</b></p></a>`;
const DISC=`<div class="note">${T('Informasi proyek ini merupakan materi penjajakan awal. Seluruh data teknis, legalitas, lahan, kapasitas, kebutuhan investasi, proyeksi keuangan, dan struktur kemitraan harus melalui verifikasi, studi kelayakan, uji tuntas (due diligence), serta perjanjian formal sebelum menjadi komitmen proyek.|This project information is preliminary and exploratory. All technical, legal, land, capacity, investment, financial projection, and partnership information is subject to verification, feasibility assessment, due diligence, and formal agreements before any project commitment.')}</div>`;
const invest=(full)=>{const body=full?`<div class="fil"><label>${T('Sektor|Sector')}<select id="fs"><option value="">${T('Semua|All')}</option>${SECT.map((s,i)=>`<option value="${i}">${T(s[0])}</option>`).join('')}</select></label><label>${T('Wilayah|Region')}<select id="fr"><option value="">${T('Semua|All')}</option>${[...new Set(PROJ.map(p=>T(p.loc)))].map(r=>`<option>${r}</option>`).join('')}</select></label></div><div class="grid" id="pl">${PROJ.map(card).join('')}</div>`:`<div class="grid">${PROJ.map(card).join('')}</div><p>${btn('invest','Lihat Semua Peluang|View All Opportunities','d')}</p>`;return sec('invest','Investasi|Investment','Mengubah Potensi Agromaritim Menjadi Peluang Investasi.|Transforming Agromaritime Potential into Investment Opportunities.',body+DISC,'n')};
const projDetail=id=>{const p=PROJ.find(q=>q.id===id);if(!p)return nf();return head(p.n,p.loc)+`<div class="w det" style="padding:30px 20px"><span class="tag ${p.st}">${T(ST[p.st])}</span>${PD.map((d,i)=>`<section><h3>${i+1}. ${T(d)}</h3><p>${T(p.d[i]||'TBC — menunggu verifikasi dan kajian lebih lanjut.|TBC — pending verification and further assessment.')}</p></section>`).join('')}${DISC}<p>${btn('contact','Minta Informasi|Request Information')} ${btn('invest','← Kembali|← Back','d')}</p></div>`};
const techSec=()=>sec('tech','Teknologi|Technology','Didukung Teknologi. Digerakkan Intelijen.|Powered by Technology. Driven by Intelligence.',`<div class="grid">${TECH.map((t,i)=>`<div class="card"><span class="num">0${i+1}</span><h3>${T(t[0])}</h3><p>${T('Arah pengembangan — bukan layanan aktif.|Development direction — not a live service.')}</p></div>`).join('')}</div>`,'dk');
const roadmap=()=>sec('road','Peta Jalan|Roadmap','Peta Jalan Pengembangan Teknologi (Usulan)|Technology Development Roadmap (Proposed)',`<div class="note">${T('Ini adalah usulan peta jalan, bukan daftar layanan yang sudah berjalan.|This is a proposed roadmap, not a list of existing live services.')}</div><div class="road">${ROAD.map(r=>`<div class="card ph1"><h3>${T(r[0])}</h3><ul>${r[1].map(i=>`<li>${T(i)}</li>`).join('')}</ul></div>`).join('')}</div>`);
const mart=()=>sec('mart','','',`<div class="mart"><p class="wm">KOMETA Mart</p><h2>${T('Menghubungkan Produk Pertanian ke Pasar yang Lebih Luas.|Connecting Agricultural Products to Wider Markets.')}</h2><p class="lead">${T('Inisiatif marketplace untuk transaksi B2B, B2C, dan B2B2C produk pertanian dan komoditas, distribusi, serta layanan digital pendukung.|A marketplace initiative for B2B, B2C and B2B2C trade in agricultural products and commodities, distribution, and supporting digital services.')}</p><div class="chips">${['B2B','B2C','B2B2C','Produsen|Producers','Pembeli|Buyers','Distributor|Distributors','Mitra Bisnis|Business Partners'].map(c=>`<span>${T(c)}</span>`).join('')}</div><div class="note" style="color:#202A24">${T('Marketplace belum aktif. Ini adalah inisiatif dalam tahap perencanaan; tidak ada transaksi nyata di situs ini.|The marketplace is not live yet. This is an initiative in planning; no real transactions occur on this site.')}</div><p>${btn('contact','Jelajahi KOMETA Mart|Explore KOMETA Mart')}</p></div>`);
const partner=()=>sec('partner','Kemitraan|Partnership','Mari Bangun Masa Depan Agromaritim Bersama.|Let\u2019s Build the Future of Agromaritime Together.',`<div class="grid">${PART.map((p,i)=>`<a class="card" href="#/contact?t=${i}"><span class="num">0${i+1}</span><h3>${T(p)}</h3></a>`).join('')}</div><p style="margin-top:24px">${btn('contact','Hubungi Kami|Contact Us','d')}</p>`,'s');
const insights=()=>sec('insights','Wawasan|Insights','Wawasan & Pembaruan|Insights & Updates',`<div class="note">${T('Placeholder editorial — belum ada artikel yang dipublikasikan.|Editorial placeholders — no articles published yet.')}</div><div class="grid">${INS.map(i=>`<div class="card"><span class="tag exp">Placeholder</span><h3 style="margin-top:10px">${T(i)}</h3><p>${T('Artikel akan segera hadir.|Articles coming soon.')}</p></div>`).join('')}</div>`);
const about=()=>head('Tentang KOMETA|About KOMETA','Profil kelembagaan dan ekosistem KOMETA.|KOMETA institutional profile and ecosystem.')+`
<div class="w det" style="padding:30px 20px">
  <img class="about-visual" src="/assets/home-about.jpeg" alt="KOMETA integrated agromaritime ecosystem" loading="lazy">

  <section>
    <h3>${T('Profil KOMETA|KOMETA Profile')}</h3>
    <p><strong>KOMETA (Koperasi Jasa Multi Pihak Modern Teknologi Nusantara)</strong> ${T('adalah koperasi modern berbasis teknologi yang berfokus pada penguatan dan pemberdayaan ekonomi rakyat Indonesia.|is a modern technology-based multi-stakeholder cooperative focused on strengthening and empowering Indonesia’s people-driven economy.')}</p>
    <p>${T('KOMETA mengintegrasikan pelaku di sektor Agro Maritim dalam satu ekosistem kolaboratif yang terstruktur, terukur, dan berkelanjutan.|KOMETA integrates stakeholders across the Agro-Maritime sectors into one structured, measurable, and sustainable collaborative ecosystem.')}</p>
    <p>${T('KOMETA hadir sebagai solusi atas tantangan ekonomi kerakyatan yang masih terfragmentasi, dengan membangun sistem yang menghubungkan produksi, sumber daya manusia, aset, modal, dan pasar secara menyeluruh dari hulu ke hilir.|KOMETA addresses the fragmentation of the people’s economy by building an integrated system connecting production, human resources, assets, capital, and markets from upstream to downstream.')}</p>
  </section>

  <section>
    <h3>${T('Legalitas Kelembagaan|Institutional Legality')}</h3>
    <div class="legal-kometa" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px">
      <div style="padding:20px;background:#F5F1E8;border-radius:12px">
        <strong>${T('Akta Pendirian|Deed of Establishment')}</strong>
        <p>Nomor 29</p>
        <p>${T('Tanggal 26 Desember 2024|Dated 26 December 2024')}</p>
      </div>
      <div style="padding:20px;background:#F5F1E8;border-radius:12px">
        <strong>KEMENKUMHAM</strong>
        <p>AHU-0000281.AH.01.29.TAHUN 2025</p>
      </div>
    </div>
  </section>

  <section>
    <h3>${T('Visi|Vision')}</h3>
    <p>${T('Menjadi koperasi multi pihak modern pertama yang terdepan dalam membangun ekosistem ekonomi rakyat yang tangguh, inklusif, dan berkelanjutan di Indonesia.|To become the first leading modern multi-stakeholder cooperative in building a resilient, inclusive, and sustainable people-driven economic ecosystem in Indonesia.')}</p>
  </section>

  <section>
    <h3>${T('Misi|Mission')}</h3>
    <ol>
      <li>${T('Membangun ekosistem koperasi modern berbasis teknologi bagi anggota sektor Agro Maritim.|Build a technology-based modern cooperative ecosystem for members in the Agro-Maritime sectors.')}</li>
      <li>${T('Meningkatkan kapasitas anggota melalui akses pasar dan pengembangan SDM yang adaptif dalam menghadapi perubahan industri.|Strengthen members’ capacity through market access and human resource development that adapts to industry changes.')}</li>
      <li>${T('Meningkatkan produktivitas dan daya saing anggota melalui pendampingan dan inovasi berkelanjutan.|Increase members’ productivity and competitiveness through continuous assistance and innovation.')}</li>
    </ol>
  </section>

  <section style="padding:28px;background:#F5F1E8;border-radius:14px;text-align:center">
    <h3>${T('Komitmen KOMETA|KOMETA Commitment')}</h3>
    <p style="font-size:clamp(19px,2.5vw,27px);font-weight:700;color:#305986">
      ${T('Menghubungkan Petani, Nelayan, Peternak, UMKM, Talenta, dan Modal dalam Satu Ekosistem Berbasis Teknologi|Connecting Farmers, Fishers, Livestock Producers, MSMEs, Talent, and Capital in One Technology-Based Ecosystem')}
    </p>
    <p style="font-size:clamp(24px,3vw,34px);font-weight:800;color:#0E8388;margin-top:20px">#BisaBersamaKometa</p>
  </section>
</div>`;
const contact=(q)=>{const t=+(q.get('t')??-1);return head('Kontak & Kemitraan|Contact & Partnership','Sampaikan minat kolaborasi Anda.|Tell us about your collaboration interest.')+`<div class="w" style="padding:30px 20px">
<div class="contact-info" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;margin-bottom:28px">
<section style="padding:22px;background:#F1F2F0;border-radius:12px">
<h3>${T('Alamat Kantor|Office Address')}</h3>
<p>Jl. Gatot Subroto No. 24–25, RT.2/RW.2, Kuningan Barat, Kecamatan Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12930</p>
<a href="https://www.google.com/maps/search/?api=1&query=Jl.+Gatot+Subroto+No.24-25+Jakarta+Selatan" target="_blank" rel="noopener">${T('Lihat di Google Maps|View on Google Maps')} ↗</a>
</section>
<section style="padding:22px;background:#F1F2F0;border-radius:12px">
<h3>${T('Telepon & WhatsApp|Phone & WhatsApp')}</h3>
<p>0815 1855 008</p>
<a href="https://wa.me/628151855008" target="_blank" rel="noopener">${T('Hubungi melalui WhatsApp|Contact via WhatsApp')} ↗</a>
</section>
<section style="padding:22px;background:#F1F2F0;border-radius:12px">
<h3>Instagram</h3>
<p>@kometa.id</p>
<a href="https://www.instagram.com/kometa.id/" target="_blank" rel="noopener">${T('Kunjungi Instagram KOMETA|Visit KOMETA Instagram')} ↗</a>
</section>
</div>
<div class="note">${T('Pesan melalui formulir ini akan disimpan dalam sistem KOMETA untuk ditindaklanjuti oleh tim.|Messages submitted through this form will be stored in the KOMETA system for team follow-up.')}</div><form id="cf" novalidate><label>${T('Nama|Name')}<input name="name" autocomplete="name" required><span class="err" data-e="name"></span></label><label>Email<input name="email" type="email" autocomplete="email" required><span class="err" data-e="email"></span></label><label>${T('Jalur kemitraan|Partnership pathway')}<select name="type">${PART.map((p,i)=>`<option ${i===t?'selected':''}>${T(p)}</option>`).join('')}</select></label><label>${T('Pesan|Message')}<textarea name="msg" rows="5" required></textarea><span class="err" data-e="msg"></span></label><button class="btn d" type="submit">${T('Kirim Pesan|Submit Message')}</button><div id="fs-out" role="status"></div></form></div>`};
const nf=()=>head('404|404','Halaman tidak ditemukan.|Page not found.')+`<div class="w" style="padding:30px 20px">${btn('','Kembali ke Beranda|Back to Home','d')}</div>`;

/* KOMETA SECTOR DETAIL GIS 2026 */
const SECTOR_GIS=[
{
intro:'Pengembangan pertanian tanaman pangan dan hortikultura dimulai dari pemahaman kondisi spasial lahan, kesesuaian komoditas, ketersediaan air, dan akses menuju fasilitas pascapanen.|Food crop and horticulture development begins with understanding land conditions, crop suitability, water availability and access to post-harvest facilities.',
gis:'Pemetaan batas dan luas lahan; penggunaan dan tutupan lahan; kemiringan dan elevasi; karakteristik tanah; sumber air dan jaringan irigasi; curah hujan; akses jalan; serta kedekatan dengan gudang dan pasar. Citra satelit dan data penginderaan jauh dapat digunakan untuk memantau perubahan tutupan lahan dan kondisi vegetasi jika datanya tersedia.|Mapping of land boundaries and area; land use and cover; slope and elevation; soil characteristics; water sources and irrigation; rainfall; road access; and proximity to warehouses and markets. Satellite imagery and remote sensing data may be used to monitor land-cover changes and vegetation conditions where data is available.',
analysis:'Analisis kesesuaian lahan untuk komoditas pangan dan hortikultura; identifikasi faktor pembatas; analisis kebutuhan air; pengelompokan zona pengembangan; serta penilaian aksesibilitas dan potensi produktivitas berdasarkan data yang tersedia.|Land suitability analysis for food crops and horticulture; limiting-factor identification; water requirements; development zoning; and accessibility and productivity assessment based on available data.',
operation:'Penyusunan rencana tanam dan kalender produksi; pencatatan luas tanam; pemantauan fase pertumbuhan; pencatatan input dan kegiatan budidaya; monitoring kondisi tanaman; serta evaluasi hasil panen. Data lapangan dapat diintegrasikan dengan dashboard monitoring.|Crop planning and production calendars; planted-area records; growth-stage monitoring; input and cultivation records; crop-condition monitoring; and harvest evaluation. Field data can be integrated into a monitoring dashboard.',
chain:'Pemetaan sentra produksi, titik pengumpulan, fasilitas sortasi dan penyimpanan, jalur distribusi, kebutuhan pengolahan, serta koneksi ke pembeli dan pasar.|Mapping of production centers, collection points, sorting and storage facilities, distribution routes, processing needs, and connections to buyers and markets.',
outputs:'Peta lokasi dan batas lahan; peta kesesuaian komoditas; peta zona prioritas; profil potensi lahan; rencana pengembangan; dashboard monitoring; dan kajian awal rantai pasok.|Location and land-boundary maps; crop-suitability maps; priority-zone maps; land-potential profiles; development plans; monitoring dashboards; and preliminary supply-chain assessments.'
},
{
intro:'Pengembangan perkebunan berorientasi pada pengelolaan aset lahan, pemilihan komoditas, produktivitas kebun, konektivitas logistik, serta peluang hilirisasi.|Plantation development focuses on land-asset management, commodity selection, plantation productivity, logistics connectivity and downstream opportunities.',
gis:'Pemetaan batas bidang dan blok kebun; luas efektif dan penggunaan lahan; topografi, elevasi dan kemiringan; kondisi tanah; jaringan sungai dan sumber air; curah hujan; jalan kebun; fasilitas produksi; serta jarak ke pabrik dan pelabuhan. Data satelit dapat membantu pemantauan perubahan tutupan lahan dan kondisi vegetasi.|Mapping of land parcels and plantation blocks; effective area and land use; topography, elevation and slope; soil conditions; rivers and water sources; rainfall; plantation roads; production facilities; and distance to mills and ports. Satellite data can support monitoring of land-cover changes and vegetation conditions.',
analysis:'Analisis kesesuaian lahan berdasarkan kebutuhan komoditas; identifikasi area potensial dan area dengan kendala; pembagian blok pengembangan; analisis aksesibilitas; serta pemetaan hubungan kebun, fasilitas pengolahan, dan jalur distribusi.|Commodity-specific land suitability analysis; identification of potential and constrained areas; development-block delineation; accessibility analysis; and mapping of plantations, processing facilities and distribution routes.',
operation:'Perencanaan pembukaan atau rehabilitasi area sesuai perizinan dan hasil kajian; pencatatan blok dan umur tanaman; monitoring kegiatan pemeliharaan; pemantauan produktivitas; pengelolaan tenaga kerja dan input; serta pencatatan hasil produksi.|Planning of land development or rehabilitation subject to permits and assessment; block and crop-age records; maintenance monitoring; productivity monitoring; workforce and input management; and production records.',
chain:'Analisis lokasi tempat pengumpulan hasil, akses kendaraan, kapasitas dan lokasi pabrik, kebutuhan penyimpanan, pengolahan lanjutan, serta koneksi dengan industri dan pembeli.|Analysis of collection points, vehicle access, mill location and capacity, storage needs, downstream processing, and connections to industry and buyers.',
outputs:'Peta blok dan aset perkebunan; peta kesesuaian komoditas; peta akses dan infrastruktur; profil aset; rencana pengembangan dan hilirisasi; serta dashboard monitoring kebun.|Plantation-block and asset maps; commodity-suitability maps; access and infrastructure maps; asset profiles; development and downstream plans; and plantation monitoring dashboards.'
},
{
intro:'Pengembangan akuakultur mengintegrasikan kesesuaian lokasi perairan, kualitas lingkungan, infrastruktur budidaya, manajemen produksi, dan akses pasar.|Aquaculture development integrates site suitability, environmental quality, farming infrastructure, production management and market access.',
gis:'Pemetaan garis pantai, tambak, kolam, keramba, dan batas area budidaya; kedalaman dan karakteristik perairan jika tersedia; sumber air dan saluran masuk-keluar; penggunaan lahan sekitar; akses jalan; fasilitas benih, pakan, dan es; serta jarak ke titik pendaratan dan pasar. Data spasial dapat dikombinasikan dengan pengukuran kualitas air.|Mapping of coastlines, ponds, cages and aquaculture boundaries; water depth and characteristics where available; water sources and inlet-outlet channels; surrounding land use; road access; hatchery, feed and ice facilities; and distance to landing points and markets. Spatial data can be combined with water-quality measurements.',
analysis:'Analisis kesesuaian lokasi berdasarkan jenis budidaya; pemetaan risiko lingkungan; analisis ketersediaan dan sirkulasi air; identifikasi konflik pemanfaatan ruang; serta evaluasi akses input dan pasar.|Site suitability analysis by farming type; environmental risk mapping; water availability and circulation analysis; identification of spatial-use conflicts; and assessment of input and market access.',
operation:'Pencatatan siklus budidaya, benih, pakan, kepadatan tebar, mortalitas, kualitas air, pertumbuhan, dan panen. Sensor IoT dapat digunakan untuk parameter seperti suhu, pH, oksigen terlarut, dan salinitas sesuai kebutuhan serta perangkat yang tersedia.|Recording of farming cycles, seed, feed, stocking density, mortality, water quality, growth and harvest. IoT sensors may monitor parameters such as temperature, pH, dissolved oxygen and salinity according to operational needs and available devices.',
chain:'Pemetaan pemasok benih dan pakan, fasilitas penyimpanan dingin, titik pengumpulan, unit pengolahan, jalur distribusi, serta kebutuhan pembeli.|Mapping of seed and feed suppliers, cold-storage facilities, collection points, processing units, distribution routes and buyer requirements.',
outputs:'Peta lokasi budidaya; peta kesesuaian perairan; profil lingkungan; rencana fasilitas; sistem pencatatan siklus budidaya; dashboard kualitas air dan produksi jika terintegrasi; serta kajian rantai pasok.|Aquaculture-site maps; water-suitability maps; environmental profiles; facility plans; farming-cycle records; water-quality and production dashboards where integrated; and supply-chain assessments.'
},
{
intro:'Pengembangan perikanan tangkap berfokus pada pemetaan wilayah dan infrastruktur perikanan, konektivitas nelayan, penanganan hasil tangkap, logistik dingin, dan akses pasar.|Capture fisheries development focuses on mapping fishing areas and infrastructure, fisher connectivity, catch handling, cold-chain logistics and market access.',
gis:'Pemetaan pelabuhan perikanan, tempat pelelangan ikan, titik pendaratan, sentra nelayan, fasilitas es dan penyimpanan dingin, jalur transportasi, serta lokasi pasar. Informasi wilayah penangkapan hanya digunakan dari sumber data yang sah dan sesuai ketentuan; data oseanografi seperti suhu permukaan laut dan arus dapat dipakai jika tersedia.|Mapping of fishing ports, fish auctions, landing sites, fishing communities, ice and cold-storage facilities, transport routes and markets. Fishing-ground information must come from lawful and compliant data sources; oceanographic information such as sea-surface temperature and currents may be used where available.',
analysis:'Analisis jangkauan layanan pelabuhan; aksesibilitas dari sentra nelayan; kebutuhan fasilitas pascapanen; konektivitas rantai dingin; serta identifikasi kesenjangan infrastruktur dan distribusi.|Analysis of port-service coverage; accessibility from fishing communities; post-harvest facility needs; cold-chain connectivity; and identification of infrastructure and distribution gaps.',
operation:'Pencatatan hasil tangkapan, jenis komoditas, volume, mutu, waktu pendaratan, harga, dan tujuan distribusi. Informasi dapat dihimpun dari nelayan, koperasi, pelabuhan, dan mitra yang berpartisipasi.|Recording of catch, commodity types, volume, quality, landing time, prices and distribution destinations. Information may be collected from participating fishers, cooperatives, ports and partners.',
chain:'Pemetaan alur hasil tangkap dari nelayan ke tempat pendaratan, pelelangan, penyimpanan dingin, pengolahan, transportasi, dan pembeli. Fokus pada pengurangan kehilangan mutu dan peningkatan keterlacakan.|Mapping of catch flows from fishers to landing sites, auctions, cold storage, processing, transport and buyers. Focus on reducing quality losses and improving traceability.',
outputs:'Peta infrastruktur perikanan; peta konektivitas sentra nelayan; profil fasilitas pascapanen; analisis rantai dingin; dashboard informasi komoditas; serta kajian akses pasar.|Fisheries-infrastructure maps; fishing-community connectivity maps; post-harvest facility profiles; cold-chain analysis; commodity-information dashboards; and market-access assessments.'
},
{
intro:'Pengembangan peternakan menghubungkan kesesuaian lokasi, ketersediaan pakan, kesehatan ternak, fasilitas produksi, pengolahan, dan jaringan distribusi.|Livestock development connects site suitability, feed availability, animal health, production facilities, processing and distribution networks.',
gis:'Pemetaan lokasi kandang dan peternakan; batas dan penggunaan lahan; topografi dan kemiringan; sumber air; ketersediaan lahan pakan; akses jalan; fasilitas kesehatan hewan; rumah potong hewan; unit pengolahan; serta jarak ke pasar. Pemetaan dapat memasukkan zona risiko lingkungan dan biosekuriti sesuai data dan regulasi.|Mapping of farms and livestock facilities; land boundaries and use; topography and slope; water sources; feed-land availability; road access; animal-health facilities; abattoirs; processing units; and distance to markets. Mapping may include environmental-risk and biosecurity zones based on available data and regulations.',
analysis:'Analisis kesesuaian lokasi peternakan; kapasitas daya dukung lingkungan; ketersediaan air dan pakan; akses layanan kesehatan hewan; serta pemetaan potensi dan risiko operasional.|Livestock-site suitability analysis; environmental carrying capacity; water and feed availability; access to animal-health services; and mapping of operational potential and risks.',
operation:'Pencatatan populasi, jenis dan umur ternak, asal ternak, pakan, bobot, reproduksi, kesehatan, vaksinasi, mortalitas, dan hasil produksi. Sistem digital dapat membantu pemantauan aset ternak dan riwayat pemeliharaan.|Recording of livestock population, type and age, origin, feed, weight, reproduction, health, vaccination, mortality and production. Digital systems can support livestock-asset monitoring and husbandry histories.',
chain:'Pemetaan pemasok pakan dan bibit; fasilitas pengumpulan; layanan kesehatan; rumah potong; pengolahan daging dan produk turunan; transportasi; serta jaringan pembeli.|Mapping of feed and breeding-stock suppliers; collection facilities; health services; abattoirs; meat and by-product processing; transport; and buyer networks.',
outputs:'Peta lokasi dan fasilitas peternakan; peta kesesuaian lokasi; profil ketersediaan pakan dan air; sistem pencatatan ternak; dashboard operasional; serta kajian rantai pasok dan hilirisasi.|Livestock-site and facility maps; site-suitability maps; feed and water availability profiles; livestock records; operational dashboards; and supply-chain and downstream assessments.'
}
];

const sectorDetail=(i)=>{
 const d=SECTOR_GIS[i], s=SECT[i];
 if(!d)return nf();
 const section=(title,body)=>`<section class="sector-detail-section"><h3>${T(title)}</h3><p>${T(body)}</p></section>`;
 return head('KOMETA '+s[0]+'|KOMETA '+s[0],s[1])+
 `<div class="w det sector-detail">
 <a class="sector-back" href="#/eco">← ${T('Kembali ke Ekosistem|Back to Ecosystem')}</a>
 <figure class="sector-hero-image"><img src="${['/assets/agriculture.jpeg','/assets/plantation.jpeg','/assets/aquaculture.jpeg','/assets/fisheries.jpeg','/assets/livestock.jpeg'][i]}" alt="${T(s[0])}" loading="lazy"></figure>
 <h2>${T('Apa yang dikembangkan KOMETA|What KOMETA develops')}</h2>
 <p class="sector-lead">${T(d.intro)}</p>
 ${section('1. KOMETA Land Intelligence|1. KOMETA Land Intelligence',d.gis)}
 ${section('2. Analisis Potensi dan Kesesuaian|2. Potential and Suitability Analysis',d.analysis)}
 ${section('3. Perencanaan dan Monitoring Operasional|3. Operational Planning and Monitoring',d.operation)}
 ${section('4. Supply Chain dan Hilirisasi|4. Supply Chain and Downstream Development',d.chain)}
 ${section('5. Keluaran dan Deliverables|5. Outputs and Deliverables',d.outputs)}
 <section class="sector-detail-section"><h3>${T('Fokus sektor KOMETA|KOMETA sector focus')}</h3>
 <p>${T(s[1])}</p><p><b>${T('Fokus pengembangan|Development focus')}:</b> ${T(s[2])}</p>
 <p><b>${T('Potensi layanan|Potential services')}:</b> ${T(s[3])}</p></section>
 <div class="note">${T('Ruang lingkup dan deliverables disesuaikan dengan data, kondisi lokasi, kebutuhan mitra, perizinan, serta studi teknis dan kelayakan. Fitur yang memerlukan sensor, citra berbayar, atau integrasi pihak ketiga hanya dijalankan jika tersedia dan disepakati.|Scope and deliverables are tailored to data availability, site conditions, partner requirements, permits, and technical and feasibility studies. Features requiring sensors, paid imagery or third-party integrations are implemented only when available and agreed.')}</div>
 <p>${btn('contact?t='+i,'Diskusikan Pengembangan Sektor|Discuss Sector Development','d')}</p>
 </div>`;
};

const PAGES={
'':()=>hero()+intro()+eco()+sectors(0)+invest(0)+partner(),
about,
eco:()=>head('Ekosistem KOMETA|KOMETA Ecosystem','Sektor, program, dan teknologi dalam satu ekosistem.|Sectors, programs and technology in one ecosystem.')+eco()+sectors(1)+progs()+techSec()+roadmap(),
invest:()=>head('Proyek & Peluang Pengembangan|Projects & Development Opportunities','Proyek dalam tahap penjajakan dan pengembangan.|Projects under exploration and development.')+invest(1),
mart:()=>head('KOMETA Mart|KOMETA Mart','Inisiatif pasar digital KOMETA.|KOMETA digital market initiative.')+mart(),
partner:()=>head('Kemitraan|Partnership','Bangun kolaborasi bersama KOMETA.|Build partnerships with KOMETA.')+partner(),
contact
};
/* ================= RENDER ================= */
function footer(){$('#foot').innerHTML=`<div class="w"><div class="fg"><div><h4>KOMETA</h4><p>${T('Ekosistem agromaritim terintegrasi yang menghubungkan lahan, manusia, teknologi, modal, produksi, dan pasar.|An integrated agromaritime ecosystem connecting land, people, technology, capital, production and markets.')}</p></div><div><h4>${T('Navigasi|Navigation')}</h4>${NAV.slice(0,6).map(n=>`<a href="#/${n[0]}">${T(n[1])}</a>`).join('')}</div><div><h4>${T('Platform Sektor|Sector Platforms')}</h4>${SECT.map((s,i)=>`<a href="#/sectors/${i}">KOMETA ${T(s[0])}</a>`).join('')}</div><div><h4>${T('Kemitraan & Kontak|Partnership & Contact')}</h4><a href="#/partner">${T('Kemitraan|Partnership')}</a><a href="#/contact">${T('Kontak|Contact')}</a><p><strong>${T('Alamat|Address')}</strong><br>Jl. Gatot Subroto No. 24–25, RT.2/RW.2, Kuningan Barat, Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12930</p><p><strong>${T('Telepon / WhatsApp|Phone / WhatsApp')}</strong><br><a href="https://wa.me/628151855008" target="_blank" rel="noopener">0815 1855 008</a></p><p><strong>Instagram</strong><br><a href="https://www.instagram.com/kometa.id/" target="_blank" rel="noopener">@kometa.id</a></p><a href="https://www.google.com/maps/search/?api=1&query=Jl.+Gatot+Subroto+No.24-25+Jakarta+Selatan" target="_blank" rel="noopener">${T('Lihat lokasi di Google Maps|View location on Google Maps')} ↗</a></div></div><div class="cp">© ${new Date().getFullYear()} KOMETA. ${T('Seluruh hak dilindungi.|All rights reserved.')}</div></div>`}
let io;function reveal(){io&&io.disconnect();const els=document.querySelectorAll('.rv');if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('in'));return}io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>io.observe(e))}
function bind(){const ring=$('#ring');if(ring)ring.onclick=e=>{const b=e.target.closest('.node');if(!b)return;ring.querySelectorAll('.node').forEach(n=>n.setAttribute('aria-pressed',n===b));const d=ECO[+b.dataset.i];$('#eco-d').innerHTML=`<b>${T(d[0])}</b><br>${T(d[1])}`};
const pl=$('#pl');if(pl){const f=()=>{const s=$('#fs').value,r=$('#fr').value;const l=PROJ.filter(p=>(s===''||p.sec==s)&&(r===''||T(p.loc)===r));pl.innerHTML=l.length?l.map(card).join(''):`<p>${T('Belum ada proyek yang sesuai filter.|No projects match the filters.')}</p>`};$('#fs').onchange=f;$('#fr').onchange=f}
const cf=$('#cf');
if(cf)cf.onsubmit=async e=>{
  e.preventDefault();
  const d=new FormData(cf);
  const name=String(d.get('name')||'').trim();
  const email=String(d.get('email')||'').trim();
  const type=String(d.get('type')||'').trim();
  const msg=String(d.get('msg')||'').trim();
  const er={};

  if(!name)er.name=T('Nama wajib diisi.|Name is required.');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    er.email=T('Email tidak valid.|Enter a valid email.');
  if(msg.length<10)
    er.msg=T('Pesan minimal 10 karakter.|Message must be at least 10 characters.');

  cf.querySelectorAll('[data-e]').forEach(x=>{
    x.textContent=er[x.dataset.e]||'';
  });

  const out=$('#fs-out');
  out.textContent='';
  if(Object.keys(er).length)return;

  const submit=cf.querySelector('button[type="submit"]');
  submit.disabled=true;
  submit.textContent=T('Mengirim...|Sending...');

  try{
    if(!window.kometaDB)throw new Error('Supabase client unavailable');

    const {error}=await window.kometaDB
      .from('contact_messages')
      .insert([{
        name,
        email,
        partnership_type:type,
        message:msg
      }]);

    if(error)throw error;

    cf.parentElement.innerHTML = `
      <section style="min-height:55vh;display:grid;place-items:center;text-align:center;padding:50px 20px">
        <div class="card" style="max-width:650px;width:100%;padding:45px 25px">
          <div style="font-size:64px;color:#24865b;margin-bottom:15px">✓</div>
          <span class="tag">${T('Berhasil Dikirim|Successfully Submitted')}</span>
          <h2 style="margin:20px 0 12px">${T('Terima Kasih!|Thank You!')}</h2>
          <p style="font-size:18px;font-weight:600">${T('Pesan Anda Berhasil Kami Terima.|Your Message Has Been Received.')}</p>
          <p style="line-height:1.8;color:var(--muted)">${T('Tim KOMETA akan meninjau pesan Anda dan menghubungi Anda melalui informasi kontak yang telah diberikan.|The KOMETA team will review your message and contact you using the information you provided.')}</p>
          <p style="margin-top:25px;font-weight:600">KOMETA — Integrated Agromaritime Ecosystem</p>
        </div>
      </section>
    `;
    window.scrollTo(0,0);
  }catch(error){
    console.error('KOMETA Contact:',error);
    out.className='err';
    out.textContent=T(
      'Pesan belum berhasil disimpan. Silakan coba kembali beberapa saat lagi.|Your message could not be saved. Please try again shortly.'
    );
  }finally{
    submit.disabled=false;
    submit.textContent=T('Kirim Pesan|Submit Message');
  }
};
}

function render(){const h=location.hash.replace(/^#\/?/,'');const[path,qs]=h.split('?');const[pg,sub]=path.split('/');const q=new URLSearchParams(qs||'');
let html;try{html=pg==='sectors'&&sub?sectorDetail(+sub):pg==='programs'&&sub?progDetail(+sub):pg==='invest'&&sub?projDetail(sub):(PAGES[pg]||nf)(q)}catch(e){console.error(e);html=nf()}
$('#main').innerHTML=html;$('#nav').innerHTML=NAV.map(n=>`<a href="#/${n[0]}" class="${n[0]===pg?'on':''}">${T(n[1])}</a>`).join('');footer();
document.documentElement.lang=L;document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));
const nav=NAV.find(n=>n[0]===pg);document.title=`${nav&&pg?T(nav[1])+' — ':''}KOMETA`;
$('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');window.scrollTo(0,0);bind();reveal()}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem('kl',L)}catch(e){}render()});
$('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
addEventListener('hashchange',render);render();
