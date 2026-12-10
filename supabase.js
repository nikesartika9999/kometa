(() => {
  if (!window.supabase || !window.KOMETA_SUPABASE_URL || !window.KOMETA_SUPABASE_KEY) {
    console.error("KOMETA: Supabase configuration is missing.");
    return;
  }

  window.kometaDB = window.supabase.createClient(
    window.KOMETA_SUPABASE_URL,
    window.KOMETA_SUPABASE_KEY
  );

  console.log("KOMETA: Supabase connected.");
})();
window.loadKometaCMS = async function () {
  const { data, error } = await window.kometaDB
    .from('site_content')
    .select('content_key, content_id, content_en');

  if (error) {
    console.error('CMS gagal dimuat:', error);
    return;
  }

  data.forEach(item => {
    window.KOMETA_CMS = window.KOMETA_CMS || {};
    window.KOMETA_CMS[item.content_key] = {
      id: item.content_id,
      en: item.content_en
    };
  });

  console.log('KOMETA CMS berhasil dimuat:', data.length, 'konten');
};