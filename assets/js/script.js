// ==========================================================================
// Warehouse Manager — shared UI interactions (no framework, no backend)
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {

  // Mobile sidebar toggle
  var toggleBtns = document.querySelectorAll('.sidebar-toggle');
  var sidebar = document.querySelector('.sidebar');
  var backdrop = document.querySelector('.sidebar-backdrop');

  function openSidebar() {
    if (sidebar) sidebar.classList.add('show');
    if (backdrop) backdrop.classList.add('show');
  }
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('show');
    if (backdrop) backdrop.classList.remove('show');
  }
  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', openSidebar);
  });
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  // Mark active sidebar link based on current page
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar-nav .nav-link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });

  // Bootstrap-style client-side validation (visual only, no backend)
  document.querySelectorAll('form.needs-validation').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault(); // always prevent real submission, there is no backend
      event.stopPropagation();
      form.classList.add('was-validated');

      if (form.checkValidity()) {
        // Valid form: if the form asks to redirect (e.g. login/signup demo flow), do it
        var redirectTo = form.getAttribute('data-redirect');
        if (redirectTo) {
          window.location.href = redirectTo;
        }
      }
    }, false);
  });

  // Password show/hide toggle
  document.querySelectorAll('.toggle-password').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = document.querySelector(btn.getAttribute('data-target'));
      if (!input) return;
      var isPwd = input.getAttribute('type') === 'password';
      input.setAttribute('type', isPwd ? 'text' : 'password');
      btn.querySelector('i').className = isPwd ? 'bi bi-eye-slash' : 'bi bi-eye';
    });
  });

  // Simple search/filter for tables with [data-searchable]
  document.querySelectorAll('[data-search-input]').forEach(function (input) {
    var tableId = input.getAttribute('data-search-input');
    var table = document.getElementById(tableId);
    if (!table) return;
    input.addEventListener('keyup', function () {
      var q = input.value.toLowerCase();
      table.querySelectorAll('tbody tr').forEach(function (row) {
        row.style.display = row.innerText.toLowerCase().indexOf(q) > -1 ? '' : 'none';
      });
    });
  });

  // Enable Bootstrap tooltips if present
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.forEach(function (el) {
    if (window.bootstrap) new bootstrap.Tooltip(el);
  });

});
