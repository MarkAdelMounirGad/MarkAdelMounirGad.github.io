// Shared markup for both print layouts. Edit the text here if your details change.
window.CARD = {
  front: `
  <div class="card front">
    <h1 class="name">Mark A. Mounir</h1>
    <p class="role">Program Director <span>at</span> Coptic Hope Center</p>
    <svg class="pulse" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 15 H120 L126 15 L130 8 L135 23 L141 2 L147 28 L152 15 L158 15 L162 11 L166 15 H300"/></svg>
    <ul>
      <li><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>mmounir@coptichospitals.org</li>
      <li><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>linkedin.com/in/mark-adel-mounir-03152411b</li>
      <li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>markadelmounirgad.github.io</li>
      <li><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>Nairobi, Kenya</li>
    </ul>
  </div>`,
  back: `
  <div class="card back">
    <svg class="mark" viewBox="0 0 36 16" aria-hidden="true"><path d="M1 8h9l3-6 5 12 3-6h14"/></svg>
    <div class="qr"><img src="../assets/images/qr-profile.svg" alt="QR code to markadelmounirgad.github.io"></div>
    <div>
      <h2>Scan to save my contact and see my work</h2>
      <p>Profile, experience and case studies, with one-tap Save contact.</p>
      <p class="url">markadelmounirgad.github.io</p>
    </div>
  </div>`
};
