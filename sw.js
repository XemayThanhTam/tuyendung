/* Chạy nền để nhận thông báo, kể cả khi app đang đóng. Không lưu dữ liệu ứng viên trên máy. */
const laApp = (c) => /\/quanly(\.html)?([?#]|$)/.test(c.url); // không đụng tới trang ứng viên đang mở
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { /* thông báo không kèm nội dung */ }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.t || 'Có ứng viên mới', {
      body: d.b || 'Bấm để xem và tiếp nhận hồ sơ.', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.m || undefined, data: { ma: d.m || '' } }),
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => cs.filter(laApp).forEach((c) => c.postMessage({ viec: 'taiLai' })))
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ma = (e.notification.data || {}).ma || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs.find(laApp);
    if (c) { c.postMessage({ viec: 'mo', ma }); return c.focus(); }
    return self.clients.openWindow('./quanly.html' + (ma ? '#' + ma : ''));
  }));
});
