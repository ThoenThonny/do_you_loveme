// ⚠️ WARNING: Putting a bot token directly in client-side JS means anyone who
// views this page's source (or the network tab) can see and reuse your token.
// This is fine for a private/local joke page, but rotate the token with
// @BotFather if this page is ever hosted publicly.
const BOT_TOKEN = "8540066750:AAGtpnt80IlE1Vv0g8OY4IAW-lJejbDxYi0";
const CHAT_ID = "6445389299";

const form = document.getElementById("love-form");
const statusEl = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !message) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  statusEl.textContent = "";

  const text = `💌 New love message!\n\nFrom: ${name}\nMessage: ${message}`;

  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text
      })
    });

    const data = await res.json();

    if (data.ok) {
      statusEl.innerHTML = `<span class="text-success">Sent! Thank you 💗</span>`;
      form.reset();
    } else {
      statusEl.innerHTML = `<span class="text-danger">Something went wrong: ${data.description || "unknown error"}</span>`;
    }
  } catch (err) {
    statusEl.innerHTML = `<span class="text-danger">Network error, please try again.</span>`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send 💌";
  }
});