// Componente UI mínimo (sin framework): recibe un Cart y pinta un resumen en el DOM.
export function renderCartSummary(container, cart, { onCheckout } = {}) {
  container.innerHTML = '';

  if (cart.isEmpty) {
    container.innerHTML = '<p data-testid="empty">Tu carrito está vacío</p>';
    return;
  }

  const list = document.createElement('ul');
  for (const { sku, quantity, price } of cart.items) {
    const li = document.createElement('li');
    li.textContent = `${sku} x${quantity} - $${(price * quantity).toFixed(2)}`;
    list.append(li);
  }

  const total = document.createElement('p');
  total.dataset.testid = 'subtotal';
  total.textContent = `Subtotal: $${cart.subtotal.toFixed(2)}`;

  const button = document.createElement('button');
  button.textContent = 'Pagar';
  button.addEventListener('click', () => onCheckout?.());

  container.append(list, total, button);
}
