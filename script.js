// small interactivity: mobile menu, modal, mailto form, year
document.addEventListener('DOMContentLoaded', function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile menu
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuBtn.addEventListener('click', ()=> {
    nav.classList.toggle('open');
    if(nav.classList.contains('open')){
      nav.style.display='flex';
      nav.style.flexDirection='column';
      nav.style.gap='10px';
    } else {
      nav.style.display='';
    }
  });

  // project modal
  const modal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalLink = document.getElementById('modalLink');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.project').forEach(card => {
    card.addEventListener('click', () => {
      const data = JSON.parse(card.getAttribute('data-project') || '{}');
      modalImg.src = data.img || '';
      modalTitle.textContent = data.title || '';
      modalDesc.textContent = data.desc || '';
      modalLink.href = data.link || '#';
      modal.setAttribute('aria-hidden','false');
    });
  });
  modalClose.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  modal.addEventListener('click', (e)=> {
    if(e.target === modal) modal.setAttribute('aria-hidden','true');
  });

  // contact form -> mailto (no backend). Customize recipient in index.html
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = encodeURIComponent(document.getElementById('name').value || 'No name');
    const email = encodeURIComponent(document.getElementById('email').value || '');
    const message = encodeURIComponent(document.getElementById('message').value || '');
    const subject = encodeURIComponent('Website enquiry from ' + (name));
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    // change recipient if needed (currently matches index.html)
    const recipient = 'kawsersweet@gmail.com';
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });

  // smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    })
  });
});
