describe('OrangeHRM - Fitur Login Automation', () => {

  // Hook untuk membuka halaman login OrangeHRM sebelum setiap test case berjalan
  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    // Memastikan halaman login telah termuat sempurna sebelum interaksi dilakukan
    cy.get('.orangehrm-login-branding').should('be.visible');
  });

  it('TC-001: Login Berhasil dengan Kredensial Valid', () => {
    // Aksi input username dan password yang benar
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Assertion: Memastikan berhasil dialihkan ke halaman dashboard utama
    cy.url().should('include', '/dashboard/index');
    cy.get('.oxd-topbar-header-title').should('contain', 'Dashboard');
  });

  it('TC-002: Login Gagal dengan Password Salah', () => {
    // Aksi input username benar, tetapi password salah
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('salahPassword123');
    cy.get('button[type="submit"]').click();

    // Assertion: Memastikan pesan error kembar "Invalid credentials" muncul
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('have.text', 'Invalid credentials');
  });

  it('TC-003: Login Gagal dengan Username Salah', () => {
    // Aksi input username salah, password benar
    cy.get('input[name="username"]').type('UserSalah');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Assertion: Memastikan pesan error "Invalid credentials" muncul
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('have.text', 'Invalid credentials');
  });

  it('TC-004: Login Gagal dengan Mengosongkan Username dan Password', () => {
    // Aksi langsung menekan tombol login tanpa mengisi form apa pun
    cy.get('button[type="submit"]').click();

    // Assertion: Memastikan teks validasi input "Required" muncul di bawah kolom username dan password
    cy.get('.oxd-input-group__message').should('have.length', 2);
    cy.get('.oxd-input-group__message').eq(0).should('have.text', 'Required');
    cy.get('.oxd-input-group__message').eq(1).should('have.text', 'Required');
  });

  it('TC-005: Login Gagal dengan Mengosongkan Password Saja', () => {
    // Aksi mengisi username tetapi password dikosongkan
    cy.get('input[name="username"]').type('Admin');
    cy.get('button[type="submit"]').click();

    // Assertion: Memastikan teks validasi "Required" hanya muncul di kolom password
    cy.get('.oxd-input-group__message')
      .should('have.length', 1)
      .and('have.text', 'Required');
  });

});
