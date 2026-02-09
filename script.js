function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();

  // 12-hour format with AM/PM
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 becomes 12

  // Update time in HH:MM AM/PM format
  const timeString = `${hours}:${String(minutes).padStart(2, '0')} ${ampm}`;
  document.getElementById("time").textContent = timeString;

  // Update date: Month Day, Year (e.g., February 9, 2026)
  const options = { month: 'long', day: 'numeric', year: 'numeric' };
  document.getElementById("Date").textContent = now.toLocaleDateString('en-US', options);
}

// Run updateClock every second
setInterval(updateClock, 1000);
updateClock();
