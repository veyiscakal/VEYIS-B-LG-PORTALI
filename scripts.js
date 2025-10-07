// Ekonomi Haberleri RSS
fetch('https://www.milliyet.com.tr/rss/rssnew/ekonomi.xml')
  .then(res => res.text())
  .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
  .then(data => {
    const items = data.querySelectorAll("item");
    let html = "<h3>Ekonomi Haberleri</h3><ul>";
    items.forEach((item, i) => {
      if (i < 5) {
        html += `<li><a href="${item.querySelector("link").textContent}" target="_blank">${item.querySelector("title").textContent}</a></li>`;
      }
    });
    html += "</ul>";
    document.getElementById("rss-ekonomi").innerHTML = html;
  });

// Teknoloji Haberleri RSS
fetch('https://www.milliyet.com.tr/rss/rssnew/teknolojirss.xml')
  .then(res => res.text())
  .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
  .then(data => {
    const items = data.querySelectorAll("item");
    let html = "<h3>Teknoloji Haberleri</h3><ul>";
    items.forEach((item, i) => {
      if (i < 5) {
        html += `<li><a href="${item.querySelector("link").textContent}" target="_blank">${item.querySelector("title").textContent}</a></li>`;
      }
    });
    html += "</ul>";
    document.getElementById("rss-teknoloji").innerHTML = html;
  });

// Güncel Haberler RSS
fetch('https://www.milliyet.com.tr/rss/rssnew/gundem.xml')
  .then(res => res.text())
  .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
  .then(data => {
    const items = data.querySelectorAll("item");
    let html = "<h3>Güncel Haberler</h3><ul>";
    items.forEach((item, i) => {
      if (i < 5) {
        html += `<li><a href="${item.querySelector("link").textContent}" target="_blank">${item.querySelector("title").textContent}</a></li>`;
      }
    });
    html += "</ul>";
    document.getElementById("rss-guncel").innerHTML = html;
  });

// Döviz Kurları (Hasan Adıgüzel API)
fetch('http://hasanadiguzel.com.tr/api/kurgetir')
  .then(res => res.json())
  .then(data => {
    let html = "<h3>Döviz Kurları</h3><ul>";
    data.TCMB_AnlikKurBilgileri.forEach(kur => {
      html += `<li>${kur.Isim}: ${kur.ForexSelling} TL</li>`;
    });
    html += "</ul>";
    document.getElementById("doviz-kurlari").innerHTML = html;
  });
