(function () {
  var API = 'https://api.github.com/repos/iturarx-pms/ituramobileapk/releases/latest';

  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
    .then(function (release) {
      var tag = release.tag_name || release.name;
      if (!tag) return;
      var label = /^v/i.test(tag) ? tag : 'v' + tag;
      document.querySelectorAll('[data-release-version]').forEach(function (el) {
        el.textContent = label;
        el.hidden = false;
      });
      document.querySelectorAll('[data-release-link]').forEach(function (el) {
        if (release.html_url) el.href = release.html_url;
      });
      var apk = (release.assets || []).filter(function (a) {
        return /\.apk$/i.test(a.name);
      })[0];
      if (apk && apk.browser_download_url) {
        document.querySelectorAll('[data-apk-link]').forEach(function (el) {
          el.href = apk.browser_download_url;
        });
      }
    })
    .catch(function () {});
})();
