const form = document.getElementById('enquiry-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Altitude Campus enquiry');
  const body = encodeURIComponent('Name: ' + data.get('name') + '\n\n' + data.get('message'));
  window.location.href = 'mailto:ayanshamsi99072@gmail.com?subject=' + subject + '&body=' + body;
});
