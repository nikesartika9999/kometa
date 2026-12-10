(() => {
  const db = window.kometaDB;

  if (!db) {
    console.error("KOMETA: Database belum terhubung.");
    return;
  }

  window.kometaAdmin = {
    async login(email, password) {
      const { data, error } = await db.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      const { data: admin, error: adminError } = await db
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await db.auth.signOut();
        throw new Error("Akun ini belum terdaftar sebagai Admin KOMETA.");
      }

      return data.user;
    },

    async logout() {
      const { error } = await db.auth.signOut();
      if (error) throw error;
    },

    async getSession() {
      const { data, error } = await db.auth.getSession();
      if (error) throw error;
      return data.session;
    }
  };

  console.log("KOMETA: Admin module ready.");
})();
