// ------------------------------------------------------
// Simple, human-readable JavaScript for ProTech Website
// ------------------------------------------------------

document.addEventListener('DOMContentLoaded', function () {
  // ---------------------- Modal Elements ----------------------
  const modal = document.getElementById('fees-modal');
  const openBtn = document.getElementById('show-fees-modal');
  const closeBtn = document.querySelector('.close-button');
  const modalBody = document.getElementById('modal-body');

  // Identify which landing page this is
  const pageId = document.body.id || 'lp1';

  // Default JSON + render function
  let feesUrl = './data/university1-fees.json';
  let renderFees = function (data) {
    return `
      <p><strong>B.Tech (CSE):</strong> ${data.btech || 'N/A'}</p>
      <p><strong>M.Tech (AI/ML):</strong> ${data.mtech || 'N/A'}</p>
      <p><strong>MBA (Tech):</strong> ${data.mba || 'N/A'}</p>`;
  };

  // If second version of landing page
  if (pageId === 'lp2') {
    feesUrl = './data/university2-fees.json';
    renderFees = function (d) {
      return `
        <p><strong>B.Des (Fashion):</strong> ${d.bdes || 'N/A'}</p>
        <p><strong>M.Des (UX/UI):</strong> ${d.mdes || 'N/A'}</p>
        <p><strong>BFA (Animation):</strong> ${d.bfa || 'N/A'}</p>`;
    };
  }

  // ---------------------- Modal Actions ----------------------
  function openModal() {
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    modalBody.innerHTML = '<p>Loading...</p>';

    // Fetch fees JSON
    fetch(feesUrl)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load');
        return res.json();
      })
      .then(json => {
        modalBody.innerHTML = renderFees(json);
      })
      .catch(err => {
        console.error(err);
        modalBody.innerHTML = '<p>Could not load fee information.</p>';
      });
  }

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  window.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // ---------------------- Form Submission ----------------------
  const form = document.getElementById('lead-form');
  const statusEl = document.getElementById('form-status');

  // Replace with your real backend
  const PIPEDREAM_URL = 'https://eo920utcgvy158y.m.pipedream.net';

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();

    statusEl.textContent = 'Submitting...';
    statusEl.className = '';

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      state: form.state.value,
      course: form.course.value,
      intake: form.intake.value,
      consent: form.consent.checked,
      pageOrigin: pageId,
    };

    // Simple phone validation
    if (!/^[0-9]{10}$/.test(payload.phone)) {
      statusEl.textContent = 'Enter a valid 10-digit phone number.';
      statusEl.className = 'err';
      return;
    }

    fetch(PIPEDREAM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed');
        return res.json().catch(() => ({}));
      })
      .then(() => {
        statusEl.textContent = 'Thank you! Your form has been submitted.';
        statusEl.className = 'ok';
        form.reset();
      })
      .catch(() => {
        statusEl.textContent = 'Submission failed. Please try again.';
        statusEl.className = 'err';
      });
  });
});