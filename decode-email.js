const emaildecode = (e) => {
  let email = atob(e.dataset.email);
  e.href = 'mailto:' + email;
  if (!('keepLabel' in e.dataset)) e.innerHTML = email;
}
