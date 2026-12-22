// Store links live here: set iosUrl, or swap androidUrl for the Play Store listing, when the apps are published.
var CONFIG = {
  appLink: 'iturarx://app/accept-invitation',
  androidUrl: 'https://github.com/iturarx-pms/ituramobileapk/releases/latest/download/itura-release.apk',
  iosUrl: null,
  fallbackDelayMs: 2000
};

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(window.location.hash.slice(1));
  var email = params.get('email') || '';
  var code = params.get('code') || '';
  var ua = navigator.userAgent;
  var platform = /android/i.test(ua) ? 'android'
    : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? 'ios'
    : 'desktop';

  var query = new URLSearchParams();
  if (email) query.set('email', email);
  if (code) query.set('code', code);
  var deepLink = CONFIG.appLink + (query.toString() ? '?' + query.toString() : '');
  var appInstallable = platform === 'android' || (platform === 'ios' && CONFIG.iosUrl);

  $('year').textContent = new Date().getFullYear();
  $('open-app').href = deepLink;
  $('android-link').href = CONFIG.androidUrl;
  if (CONFIG.iosUrl) {
    $('ios-link').href = CONFIG.iosUrl;
    $('ios-link').hidden = false;
    $('ios-soon').hidden = true;
  }

  if (code) {
    $('code').textContent = code;
    $('email-note').textContent = email ? 'Sign in with ' + email + '.' : '';
    $('code-card').hidden = false;
  }

  $('copy-code').addEventListener('click', function () {
    var button = this;
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(code).then(function () {
      button.textContent = 'Copied';
      setTimeout(function () { button.textContent = 'Copy'; }, 2000);
    });
  });

  function showDownload(message) {
    $('status').textContent = message;
    $('download').hidden = false;
    $('android-tip').hidden = platform !== 'android';
    $('desktop-tip').hidden = platform !== 'desktop';
  }

  if (platform === 'desktop') {
    $('open-app').hidden = true;
    showDownload('IturaRx is a phone app. Open this invitation on your phone to get started.');
    return;
  }

  if (!appInstallable) {
    $('open-app').hidden = true;
    showDownload('The IturaRx iPhone app is on its way. Keep this email and your code until it’s available.');
    return;
  }

  // If the app opens, the page loses visibility; otherwise the patient most likely needs to install it first.
  var appOpened = false;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) appOpened = true;
  });
  setTimeout(function () {
    if (appOpened) {
      $('status').textContent = 'Continue in the IturaRx app. If it didn’t open, tap the button below.';
      return;
    }
    showDownload('Didn’t open? Install the app first, then come back and tap Open in IturaRx.');
  }, CONFIG.fallbackDelayMs);
  window.location.href = deepLink;
})();
