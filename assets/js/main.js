(function () {
  // Mobile navigation menu toggle (shared across all pages)
  var menuBtn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var isHidden = menu.hasAttribute('hidden');
      if (isHidden) {
        menu.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        menu.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Password visibility toggle on login page
  var loginPwInput = document.getElementById('login-password');
  var loginPwToggle = document.getElementById('toggle-login-password');
  if (loginPwInput && loginPwToggle) {
    loginPwToggle.addEventListener('click', function () {
      var isPw = loginPwInput.type === 'password';
      loginPwInput.type = isPw ? 'text' : 'password';
      loginPwToggle.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
      loginPwToggle.querySelector('span').textContent = isPw ? 'visibility_off' : 'visibility';
    });
  }

  // Password visibility toggles on registration pages
  document.querySelectorAll('[data-pw-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-pw-toggle'));
      if (!target) return;
      var isPw = target.type === 'password';
      target.type = isPw ? 'text' : 'password';
      btn.querySelector('span').textContent = isPw ? 'visibility_off' : 'visibility';
    });
  });

  // Login form client-side validation
  var loginForm = document.getElementById('login-form');
  if (loginForm) {
    var emailInput = document.getElementById('login-email');
    var emailErr = document.getElementById('login-email-error');
    var pwErr = document.getElementById('login-password-error');
    var errBanner = document.getElementById('login-error-banner');
    var okBanner = document.getElementById('login-success-banner');
    var submitBtn = document.getElementById('login-submit-btn');
    var submitLabel = document.getElementById('login-submit-label');

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      errBanner.setAttribute('hidden', '');
      okBanner.setAttribute('hidden', '');
      emailErr.setAttribute('hidden', '');
      pwErr.setAttribute('hidden', '');
      emailInput.removeAttribute('aria-invalid');
      loginPwInput.removeAttribute('aria-invalid');

      var valid = true;
      if (!emailInput.value || emailInput.value.indexOf('@') === -1) {
        emailErr.removeAttribute('hidden');
        emailInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }
      if (!loginPwInput.value) {
        pwErr.removeAttribute('hidden');
        loginPwInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }
      if (!valid) {
        errBanner.removeAttribute('hidden');
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = 'Signing in...';
      setTimeout(function () {
        submitBtn.disabled = false;
        submitLabel.textContent = 'Sign In';
        okBanner.removeAttribute('hidden');
      }, 700);
    });
  }

  // Customer registration form client-side validation
  var custForm = document.getElementById('cust-reg-form');
  if (custForm) {
    custForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = [
        { el: document.getElementById('cust-name'), err: document.getElementById('cust-name-error'), check: function (v) { return v.trim().length >= 2; } },
        { el: document.getElementById('cust-email'), err: document.getElementById('cust-email-error'), check: function (v) { return v.indexOf('@') > 0 && v.indexOf('.') > v.indexOf('@'); } },
        { el: document.getElementById('cust-phone'), err: document.getElementById('cust-phone-error'), check: function (v) { return v.replace(/\D/g, '').length >= 10; } },
        { el: document.getElementById('cust-password'), err: document.getElementById('cust-password-error'), check: function (v) { return v.length >= 8; } },
        { el: document.getElementById('cust-confirm-password'), err: document.getElementById('cust-confirm-error'), check: function (v) { return v && v === document.getElementById('cust-password').value; } }
      ];
      var valid = true;
      fields.forEach(function (f) {
        f.err.setAttribute('hidden', '');
        f.el.removeAttribute('aria-invalid');
        if (!f.check(f.el.value)) {
          f.err.removeAttribute('hidden');
          f.el.setAttribute('aria-invalid', 'true');
          valid = false;
        }
      });
      var terms = document.getElementById('cust-terms');
      var termsErr = document.getElementById('cust-terms-error');
      termsErr.setAttribute('hidden', '');
      if (!terms.checked) {
        termsErr.removeAttribute('hidden');
        valid = false;
      }

      var errBanner = document.getElementById('cust-error-banner');
      var okBanner = document.getElementById('cust-success-banner');
      errBanner.setAttribute('hidden', '');
      okBanner.setAttribute('hidden', '');
      if (!valid) {
        errBanner.removeAttribute('hidden');
        return;
      }

      var btn = document.getElementById('cust-submit-btn');
      var label = document.getElementById('cust-submit-label');
      btn.disabled = true;
      label.textContent = 'Creating account...';
      setTimeout(function () {
        btn.disabled = false;
        label.textContent = 'Create Account';
        okBanner.removeAttribute('hidden');
      }, 700);
    });
  }

  // Lawyer registration form client-side validation
  var lawyerForm = document.getElementById('lawyer-reg-form');
  if (lawyerForm) {
    lawyerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = [
        { el: document.getElementById('lawyer-name'), err: document.getElementById('lawyer-name-error'), check: function (v) { return v.trim().length >= 2; } },
        { el: document.getElementById('lawyer-email'), err: document.getElementById('lawyer-email-error'), check: function (v) { return v.indexOf('@') > 0 && v.indexOf('.') > v.indexOf('@'); } },
        { el: document.getElementById('lawyer-phone'), err: document.getElementById('lawyer-phone-error'), check: function (v) { return v.replace(/\D/g, '').length >= 10; } },
        { el: document.getElementById('lawyer-bar-no'), err: document.getElementById('lawyer-bar-no-error'), check: function (v) { return v.trim().length >= 4; } },
        { el: document.getElementById('lawyer-state-bar'), err: document.getElementById('lawyer-state-bar-error'), check: function (v) { return v.trim().length > 0; } },
        { el: document.getElementById('lawyer-password'), err: document.getElementById('lawyer-password-error'), check: function (v) { return v.length >= 8; } },
        { el: document.getElementById('lawyer-confirm-password'), err: document.getElementById('lawyer-confirm-error'), check: function (v) { return v && v === document.getElementById('lawyer-password').value; } }
      ];
      var valid = true;
      fields.forEach(function (f) {
        f.err.setAttribute('hidden', '');
        f.el.removeAttribute('aria-invalid');
        if (!f.check(f.el.value)) {
          f.err.removeAttribute('hidden');
          f.el.setAttribute('aria-invalid', 'true');
          valid = false;
        }
      });
      var terms = document.getElementById('lawyer-terms');
      var termsErr = document.getElementById('lawyer-terms-error');
      termsErr.setAttribute('hidden', '');
      if (!terms.checked) {
        termsErr.removeAttribute('hidden');
        valid = false;
      }

      var errBanner = document.getElementById('lawyer-error-banner');
      var okBanner = document.getElementById('lawyer-success-banner');
      errBanner.setAttribute('hidden', '');
      okBanner.setAttribute('hidden', '');
      if (!valid) {
        errBanner.removeAttribute('hidden');
        return;
      }

      var btn = document.getElementById('lawyer-submit-btn');
      var label = document.getElementById('lawyer-submit-label');
      btn.disabled = true;
      label.textContent = 'Submitting...';
      setTimeout(function () {
        btn.disabled = false;
        label.textContent = 'Submit Registration';
        okBanner.removeAttribute('hidden');
      }, 700);
    });
  }
})();
