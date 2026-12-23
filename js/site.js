/* Koyani CPA site script: mobile menu, policy panels, inquiry form */
(function () {
  /* ---------- Mobile menu ---------- */
  var btn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    var setOpen = function (o) {
      nav.classList.toggle('open', o);
      btn.setAttribute('aria-expanded', o);
      btn.textContent = o ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
  }

  /* ---------- Policy panels ---------- */
  var POL = {
    privacy: ['Privacy policy',
      '<h3>What we collect</h3><p>We only receive the information you choose to send us by email, phone or the inquiry form on this site, such as your name, email address, phone number, the service you need and any details you include.</p>' +
      '<h3>How the inquiry form works</h3><p>When you press Submit, the details you entered are sent to us by email. Our form is delivered through Google (Google Apps Script and Gmail), which processes the message under its own privacy terms. This website itself does not keep a copy.</p>' +
      '<h3>How we use it</h3><p>We use your contact details to respond to your inquiry, discuss your needs and provide the services you engage us for. We do not sell your information or use it for marketing without your separate permission.</p>' +
      '<h3>Sensitive information</h3><p>Please do not send Social Security numbers, account numbers, tax returns or other sensitive documents through general email or the inquiry form. Once we connect, we will agree on a suitable way to share documents.</p>' +
      '<h3>Client confidentiality</h3><p>Client information is kept confidential in line with the professional standards that apply to Certified Public Accountants, and is shared only as needed to perform our services or as required by law.</p>' +
      '<h3>Tax return information</h3><p>We do not use or disclose your tax return information for any purpose other than preparing your return unless you give written consent or the disclosure is otherwise permitted under Internal Revenue Code section 7216 and its regulations.</p>' +
      '<h3>Protecting client information</h3><p>We use administrative, technical and physical safeguards designed to protect the personal and financial information clients share with us. Clients receive our privacy notice when an engagement begins.</p>' +
      '<h3>Contact</h3><p>Questions about this policy can be sent to info@koyanicpa.com or (502) 509-5794.</p>'],
    terms: ['Terms of service',
      '<h3>About this site</h3><p>This website provides general information about Koyani CPA and its services. Its content is not tax, accounting or legal advice for your specific situation.</p>' +
      '<h3>No client relationship</h3><p>Visiting this site, sending an inquiry or speaking with us does not create a client relationship. An engagement begins only once we both agree to the scope of work, usually in a written engagement letter.</p>' +
      '<h3>Appointments and quotes</h3><p>Appointment requests are subject to confirmation. Quotes depend on the scope and complexity of the work and are confirmed before work begins.</p>' +
      '<h3>Accuracy</h3><p>We aim to keep this site accurate and current, but tax rules and deadlines change. Please confirm anything that affects a decision with us directly.</p>' +
      '<h3>Governing law</h3><p>These terms are governed by the laws of the Commonwealth of Kentucky.</p>'],
    refund: ['Refund policy',
      '<h3>Fees</h3><p>Fees are agreed with you before work begins and are set out in your engagement terms.</p>' +
      '<h3>Before work starts</h3><p>If you cancel an engagement before any work has been performed, any amount you prepaid will be refunded.</p>' +
      '<h3>After work starts</h3><p>Once work is underway, fees cover the time and effort already spent. If you end an engagement partway through, you will be charged only for work completed up to that point, and any remaining prepaid balance will be refunded.</p>' +
      '<h3>Concerns</h3><p>If you are not satisfied with our work, contact us at info@koyanicpa.com or (502) 509-5794 and we will work with you to address it.</p>'],
    cookies: ['Cookie policy',
      '<h3>Our approach</h3><p>This site does not use analytics, tracking or advertising cookies.</p>' +
      '<h3>Essential cookies</h3><p>The services that host this site may set essential cookies needed to deliver pages securely and keep the site running. These cannot be switched off from the site.</p>' +
      '<h3>Your choices</h3><p>You can block or delete cookies in your browser settings at any time. Blocking essential cookies may affect how the site works.</p>'],
    deletion: ['Request data deletion',
      '<p>You can ask us to delete the personal information you have sent us, such as inquiry emails and contact details.</p>' +
      '<h3>How to ask</h3><p>Email info@koyanicpa.com with the subject line “Data deletion request” and include the name and email address you used to contact us. You can also call (502) 509-5794.</p>' +
      '<h3>What happens next</h3><p>We will confirm your request and let you know once your information has been deleted. Some records connected to services we provided may need to be kept to meet professional or legal record keeping requirements, and we will tell you if that applies.</p>']
  };
  var dlg = document.getElementById('policy');
  if (dlg) {
    document.querySelectorAll('[data-policy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = POL[b.dataset.policy];
        document.getElementById('policy-title').textContent = p[0];
        document.getElementById('policy-body').innerHTML = p[1] + '<p class="updated">Last updated December 2026</p>';
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
        dlg.scrollTop = 0;
      });
    });
    document.getElementById('policy-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- Tax calendar: mark the next date (US Eastern) ---------- */
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  var next = Array.prototype.find.call(document.querySelectorAll('[data-date]'), function (li) { return li.dataset.date >= today; });
  if (next) next.querySelector('p').insertAdjacentHTML('beforeend', ' <span class="next-tag">Next date</span>');

  /* ---------- Inquiry form (contact page only) ---------- */
  var form = document.getElementById('inquiry');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };

  // Pre-select a service or request type from the link that led here, e.g. contact.html#tax-planning
  var PRESET = {
    'tax-preparation': ['f-service', 'Tax preparation'],
    'tax-planning': ['f-service', 'Tax planning'],
    'bookkeeping': ['f-service', 'Bookkeeping'],
    'payroll': ['f-service', 'Payroll'],
    'quote': ['f-type', 'Quote request'],
    'question': ['f-type', 'General inquiry'],
    'appointment': ['f-type', 'Appointment request']
  };
  var applyHash = function () {
    var p = PRESET[location.hash.slice(1)];
    if (p) $(p[0]).value = p[1];
  };
  applyHash();
  window.addEventListener('hashchange', applyHash);

  var RULES = [
    ['f-email', 'e-email', function (el) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()); }, 'Enter your email address, like name@example.com.'],
    ['f-service', 'e-service', function (el) { return !!el.value; }, 'Choose the service you need.'],
    ['f-c1', 'e-c1', function (el) { return el.checked; }, 'Check this box so we can reply to you.'],
    ['f-c2', 'e-c2', function (el) { return el.checked; }, 'Check this box to continue.']
  ];
  var check = function (r) {
    var el = $(r[0]), ok = r[2](el), msg = $(r[1]);
    if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
    msg.textContent = ok ? '' : r[3];
    msg.hidden = ok;
    return ok;
  };
  // Google Apps Script that emails the inquiry to us. The address is public by design.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwX5iU67Kki0SEjHehxJTx2Fo70dd_Z1ZAYwG1rPQCval0ITH88Nm3Bkzg1LgZc2A/exec';
  var CALL = ' Please call (502) 509-5794 or email info@koyanicpa.com.';
  var REASONS = {
    ssn: 'Your message looks like it contains a Social Security number. Please remove it and submit again.',
    invalid: 'Something in the form was not accepted. Please check your details and try again.'
  };
  var out = $('f-result'), fail = $('f-fail'), send = $('f-send');
  var setBusy = function (b) { send.disabled = b; send.textContent = b ? 'Sending...' : 'Submit'; };
  var showFail = function (t) { fail.textContent = t; fail.hidden = false; };

  form.addEventListener('input', function (e) {
    RULES.forEach(function (r) { if (r[0] === e.target.id && e.target.getAttribute('aria-invalid')) check(r); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (send.disabled) return;
    fail.hidden = true;
    var bad = RULES.filter(function (r) { return !check(r); });
    if (bad.length) { $(bad[0][0]).focus(); return; }
    var v = function (id) { return $(id).value.trim(); };
    var data = { name: v('f-name'), email: v('f-email'), phone: v('f-phone'), service: v('f-service'), type: v('f-type'),
      message: v('f-msg'), agree: true, company_fax: v('f-fax') };
    if (/\b\d{3}[- ]\d{2}[- ]\d{4}\b/.test(data.name + ' ' + data.phone + ' ' + data.message)) { showFail(REASONS.ssn); return; }
    setBusy(true);
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 30000);
    // Sent as plain text because Apps Script cannot answer the browser's JSON preflight request.
    fetch(ENDPOINT, { method: 'POST', body: JSON.stringify(data), signal: stop.signal })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) { showFail(REASONS[r.reason] || 'We could not send your inquiry.' + CALL); return; }
        $('f-to').textContent = data.email;
        form.reset(); form.hidden = true; out.hidden = false;
        out.focus({ preventScroll: true }); out.scrollIntoView({ block: 'center', behavior: 'instant' });
      })
      .catch(function () { showFail('We could not confirm that your inquiry was sent.' + CALL); })
      .then(function () { clearTimeout(timer); setBusy(false); });
  });
})();
