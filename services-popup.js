(function () {
  // Popup-HTML automatisch auf jeder Seite erzeugen
  const modal = document.createElement("div");
  modal.id = "servicesConfirmModal";
  modal.style.cssText =
    "display:none; position:fixed; inset:0; background:rgba(3,3,6,0.85); backdrop-filter:blur(8px); align-items:center; justify-content:center; padding:20px; z-index:999;";

  modal.innerHTML = `
    <div style="background:#0e101a; border:1px solid #262b45; border-radius:20px; padding:28px 24px; width:100%; max-width:390px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(91,98,224,0.2);">
      <h2 style="font-size:20px; font-weight:600; color:#ffffff; margin-bottom:8px;">Are you sure you want to switch to Services?</h2>
      <p style="font-size:12px; color:#94a3b8; margin-bottom:22px;">Powered by glideyyy’s Services</p>
      <div style="display:flex; gap:10px;">
        <button type="button" id="cancelServicesBtn" style="flex:1; background:transparent; border:1px solid #262b45; color:#94a3b8; padding:11px; border-radius:11px; font-size:14px; font-weight:500; cursor:pointer;">Cancel</button>
        <button type="button" id="confirmServicesBtn" style="flex:1; background:#5b62e0; border:none; color:#ffffff; padding:11px; border-radius:11px; font-size:14px; font-weight:600; cursor:pointer;">Continue</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  let targetUrl = "https://ngrok-free.dev";

  // Jeden "Services"-Link in der Navigationsleiste abfangen
  document.querySelectorAll('a.nav-item').forEach((link) => {
    if (link.textContent.trim().toLowerCase() === "services") {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        targetUrl = link.getAttribute("href") || targetUrl;
        modal.style.display = "flex";
      });
    }
  });

  document.getElementById("cancelServicesBtn").addEventListener("click", function () {
    modal.style.display = "none";
  });

  document.getElementById("confirmServicesBtn").addEventListener("click", function () {
    modal.style.display = "none";
    window.open(targetUrl, "_blank");
  });
})();