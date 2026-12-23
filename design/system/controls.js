/* Brio design system: the switch turns. One listener for every button with role="switch".
 * It changes aria-checked, the class on and the word; saving the setting belongs to the product,
 * which hears a "change" event on the button. Without this file a switch only shows its state. */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('button[role="switch"]');
  if (!b || b.disabled) return;
  var on = b.getAttribute('aria-checked') !== 'true';
  b.setAttribute('aria-checked', on);
  b.classList.toggle('on', on);
  b.lastChild.data = on ? 'On' : 'Off';
  b.dispatchEvent(new Event('change', { bubbles: true }));
});
