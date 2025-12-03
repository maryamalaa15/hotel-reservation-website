document.getElementById('bookingForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const roomType = document.getElementById('roomType').value;
  const guests = document.getElementById('guests').value;

  const confirmation = document.getElementById('confirmation');
  confirmation.classList.remove('hidden');
  confirmation.innerHTML = `
      <h3>Booking Confirmation</h3>
      <p>Thank you, ${name}! Your booking has been confirmed.</p>
      <p>Email: ${email}</p>
      <p>Check-in: ${checkin}</p>
      <p>Check-out: ${checkout}</p>
      <p>Room Type: ${roomType}</p>
      <p>Number of Guests: ${guests}</p>
  `;
  
  // Clear the form after submission
  document.getElementById('bookingForm').reset();
});
