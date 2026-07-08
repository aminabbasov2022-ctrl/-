(function () {
  const bookingForm = document.querySelector("#bookingForm");
  const bookingStatus = document.querySelector("#bookingStatus");
  const dateInput = bookingForm?.querySelector('input[name="date"]');

  if (dateInput) {
    const today = new Date();
    const offset = today.getTimezoneOffset() * 60000;
    dateInput.min = new Date(today.getTime() - offset).toISOString().slice(0, 10);
  }

  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(bookingForm).entries());
    const bookings = JSON.parse(localStorage.getItem("afroditaBookings") || "[]");
    bookings.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem("afroditaBookings", JSON.stringify(bookings));
    bookingStatus.textContent = `Заявка принята: ${data.service}, ${data.date} в ${data.time}.`;
    bookingForm.reset();
    if (dateInput) {
      const today = new Date();
      const offset = today.getTimezoneOffset() * 60000;
      dateInput.min = new Date(today.getTime() - offset).toISOString().slice(0, 10);
    }
  });

  const supportToggle = document.querySelector("#supportToggle");
  const supportPanel = document.querySelector("#supportPanel");
  const supportClose = document.querySelector("#supportClose");
  const supportForm = document.querySelector("#supportForm");
  const supportMessages = document.querySelector("#supportMessages");

  function setSupport(open) {
    if (!supportPanel || !supportToggle) return;
    supportPanel.hidden = !open;
    supportToggle.setAttribute("aria-expanded", String(open));
    supportToggle.hidden = open;
  }

  supportToggle?.addEventListener("click", () => setSupport(true));
  supportClose?.addEventListener("click", () => setSupport(false));

  supportForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = supportForm.elements.question;
    const text = input.value.trim();
    if (!text || !supportMessages) return;

    const userMessage = document.createElement("p");
    userMessage.className = "user-message";
    userMessage.textContent = text;
    supportMessages.append(userMessage);

    const reply = document.createElement("p");
    reply.textContent = "Спасибо! Администратор ответит в чате или перезвонит после заявки на бронирование.";
    supportMessages.append(reply);
    supportMessages.scrollTop = supportMessages.scrollHeight;
    input.value = "";
  });
})();
