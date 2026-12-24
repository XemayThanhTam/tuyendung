(() => {
  'use strict';
  const KHOA = 'tt_tuyendung_phien';
  const CHU = ['Nhân', 'Lễ', 'Trí', 'Tín', 'Nghĩa, Hiếu'];
  const CAU = {"Bán hàng": ["Bạn kể sơ về công việc gần đây nhất của mình nhé.", "Bạn từng bán hàng chưa? Nếu có thì bán gì, nếu chưa thì vì sao bạn muốn thử?", "Bạn thấy mình quay video, nói chuyện trước ống kính thế nào?", "Bạn mong muốn thu nhập mỗi tháng khoảng bao nhiêu?", "Sau này bạn muốn công việc của mình phát triển ra sao?", "Bạn hay giúp người khác việc gì?", "Lỡ làm sai, bạn thường làm gì?", "Bạn đang muốn học thêm điều gì?", "Lỡ trễ hẹn, bạn thường làm gì?", "Bạn biết ơn ai nhất? Vì sao?", "Gặp khách lần đầu, bạn bắt chuyện thế nào?", "Khách chưa biết nên mua gì, bạn hỏi khách những gì?", "Khách chê giá cao, bạn trả lời sao?", "Khách nói \"để suy nghĩ thêm\", bạn làm gì?", "Khách nhắn hỏi giá rồi im, bạn làm gì?", "Khách hỏi món hàng có nhược điểm gì không, bạn nói sao?", "Khách đang bực mình, bạn làm gì?", "Bạn tìm khách mới bằng cách nào?", "Bán xong rồi, bạn giữ liên lạc với khách thế nào?", "Gần hết tháng mà chưa đủ chỉ tiêu, bạn làm gì?"], "Kỹ thuật": ["Bạn kể sơ về công việc gần đây nhất của mình nhé.", "Bạn từng sửa hay dọn xe chưa? Nếu chưa thì vì sao bạn muốn học nghề này?", "Hiện tại bạn làm được những việc gì về xe?", "Bạn mong muốn thu nhập mỗi tháng khoảng bao nhiêu?", "Bạn thích giỏi mảng nào nhất: máy, điện, dàn áo hay sơn? Vì sao?", "Bạn hay giúp người khác việc gì?", "Lỡ làm sai, bạn thường làm gì?", "Bạn đang muốn học thêm điều gì?", "Lỡ trễ hẹn, bạn thường làm gì?", "Bạn biết ơn ai nhất? Vì sao?", "Bạn quen làm dòng xe nào nhất?", "Dọn một chiếc xe, bạn làm gì trước?", "Gặp việc chưa biết làm, bạn làm sao?", "Gặp ốc bị tuôn răng, bạn làm sao?", "Xe đề không nổ, bạn kiểm tra gì trước?", "Khi nào cần thay nhớt, thay bố thắng?", "Đang làm mà thiếu đồ nghề, bạn làm sao?", "Lỡ làm trầy xe khách, bạn làm gì?", "Làm xong, bạn kiểm tra gì trước khi giao xe?", "Bạn dùng được những đồ nghề nào?"], "Truyền thông": ["Bạn kể sơ về công việc gần đây nhất của mình nhé.", "Bạn bắt đầu quay dựng từ khi nào, thường làm video về gì?", "Trong các việc viết kịch bản, quay, dựng, diễn, bạn làm tốt nhất việc nào?", "Bạn mong muốn mức lương mỗi tháng khoảng bao nhiêu?", "Sau này bạn muốn theo hướng nào trong nghề truyền thông?", "Bạn hay giúp người khác việc gì?", "Lỡ làm sai, bạn thường làm gì?", "Bạn đang muốn học thêm điều gì?", "Lỡ trễ hẹn, bạn thường làm gì?", "Bạn biết ơn ai nhất? Vì sao?", "Bạn đang quay bằng máy gì?", "Bạn dựng clip bằng phần mềm nào?", "Bạn dùng AI vào việc gì?", "Làm xong một clip 1 phút, bạn mất bao lâu?", "Clip nhiều người xem nhất của bạn được bao nhiêu lượt?", "Quay giới thiệu một món hàng, bạn quay những cảnh nào?", "Mở đầu clip, bạn làm gì để người ta xem tiếp?", "Bạn thấy sao nếu phải diễn clip hài?", "Clip ít người xem, bạn làm gì?", "Khách bình luận chê, bạn trả lời sao?"]};
  const soCau = (h) => h.soCau || h.traLoi.length; // hồ sơ cũ chỉ có 10 câu
  const NHOM = (h) => [['Về con người', 5, 10], ['Về công việc', 0, 5], ['Về kỹ năng ' + h.viTri.toLowerCase(), 10, 20]].filter((n) => n[1] < soCau(h));
  const DONG = ['Nhận việc', 'Không phù hợp'], CHUA_GOI = ['Mới', 'Đã tiếp nhận'];
  const S = { phien: doc(), d: null, tab: 'cho', viTri: '', tt: '', tim: '', mo: '', nhap: {}, tb: false };
  const cvNho = new Map();
  const $app = document.getElementById('app');

  function doc() { try { return localStorage.getItem(KHOA) || ''; } catch (_) { return ''; } }
  function ghi(p) { S.phien = p; try { p ? localStorage.setItem(KHOA, p) : localStorage.removeItem(KHOA); } catch (_) { /* chế độ riêng tư */ } }
  /** Tạo phần tử. Dữ liệu ứng viên luôn vào dạng chữ, không bao giờ thành mã HTML. */
  function el(the, tt, ...con) {
    const e = document.createElement(the);
    for (const [k, v] of Object.entries(tt || {})) {
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v);
    }
    e.append(...con.flat().filter((x) => x !== null && x !== undefined && x !== false));
    return e;
  }
  let hBao;
  function bao(t) { const b = document.getElementById('bao'); b.textContent = t; b.className = 'hien'; clearTimeout(hBao); hBao = setTimeout(() => { b.className = ''; }, 4500); }
  async function goi(app, them) {
    const hen = new AbortController(), h = setTimeout(() => hen.abort(), 60000);
    let r;
    try { r = await (await fetch(BACKEND_URL.trim(), { method: 'POST', body: JSON.stringify({ app, phien: S.phien, ...them }), signal: hen.signal })).json(); }
    catch (_) { throw new Error('Không kết nối được, bạn kiểm tra mạng rồi thử lại.'); }
    finally { clearTimeout(h); }
    if (r.hetPhien) { ghi(''); S.d = null; cvNho.clear(); veDangNhap(r.error); throw new Error(''); }
    if (!r.ok) throw Object.assign(new Error(r.error || 'Có lỗi, bạn thử lại nhé.'), r);
    return r;
  }
  async function voiNut(nut, viec) {
    if (nut.disabled) return;
    nut.disabled = true;
    try { await viec(); } catch (e) { if (e.message) bao(e.message); } finally { nut.disabled = false; }
  }
  const ngay = (s) => { const d = new Date(s), h = (n) => String(n).padStart(2, '0'); return !s || isNaN(d) ? String(s || '') : h(d.getDate()) + '/' + h(d.getMonth() + 1) + ' ' + h(d.getHours()) + ':' + h(d.getMinutes()); };
  const treHan = (h) => CHUA_GOI.includes(h.tt) && h.han && new Date(h.han) < new Date();
  const mauTT = (t) => 'tt ' + (t === 'Mới' ? 'moi' : t === 'Nhận việc' ? 'tot' : t === 'Không phù hợp' ? '' : 'dang');

  /* ---------- Đăng nhập ---------- */
  function veDangNhap(loi) {
    document.title = 'Hồ sơ ứng viên Thành Tâm';
    const pLoi = el('p', { className: 'loi', hidden: !loi, role: 'alert' }, loi || '');
    const bLoi = (t) => { pLoi.textContent = t; pLoi.hidden = !t; };
    const email = el('input', { className: 'o', id: 'email', type: 'email', autocomplete: 'email', required: true });
    const ma = el('input', { className: 'o', id: 'ma', inputMode: 'numeric', autocomplete: 'one-time-code', maxLength: 6 });
    const nut1 = el('button', { className: 'nut' }, 'Gửi mã'), nut2 = el('button', { className: 'nut' }, 'Đăng nhập');
    const f2 = el('form', { hidden: true, noValidate: true, onsubmit: (e) => { e.preventDefault(); voiNut(nut2, async () => {
      bLoi('');
      try { ghi((await goi('dangNhap', { email: email.value, ma: ma.value })).phien); } catch (x) { bLoi(x.message); return; }
      $app.replaceChildren(el('p', { className: 'cho' }, 'Đang tải hồ sơ…')); await tai(); await kiemTB(); ve();
    }); } },
      el('p', {}, 'Nếu email đã được cấp quyền, mã 6 số sẽ tới trong khoảng 1 phút. Nhớ xem cả mục Thư rác.'),
      el('label', {}, 'Mã 6 số', ma), nut2,
      el('button', { type: 'button', className: 'chu', onclick: () => { f2.hidden = true; f1.hidden = false; bLoi(''); email.focus(); } }, 'Đổi email hoặc gửi lại mã'));
    const f1 = el('form', { noValidate: true, onsubmit: (e) => { e.preventDefault(); voiNut(nut1, async () => {
      bLoi('');
      try { await goi('guiMa', { email: email.value }); } catch (x) { bLoi(x.message); return; }
      f1.hidden = true; f2.hidden = false; ma.value = ''; ma.focus();
    }); } }, el('label', {}, 'Email', email), nut1);
    $app.replaceChildren(el('main', { className: 'dn' }, el('h1', {}, 'Hồ sơ ứng viên'), el('p', {}, 'Dành cho quản lý và phòng nhân sự Xe máy Thành Tâm.'), f1, f2, pLoi));
  }

  /* ---------- Danh sách ---------- */
  const LOC = {
    cho: ['Chờ nhận', (h) => !h.phuTrach && !DONG.includes(h.tt)],
    toi: ['Của tôi', (h) => h.phuTrach === S.d.toi.ten && !DONG.includes(h.tt)],
    tat: ['Tất cả', () => true]
  };
  const khongDau = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
  function ketQua() {
    const t = khongDau(S.tim.trim());
    return S.d.hoSo.filter((h) => LOC[S.tab][1](h) && (!S.viTri || h.viTri === S.viTri) && (!S.tt || h.tt === S.tt) &&
      (!t || khongDau(h.ten + ' ' + h.sdt + ' ' + h.ma).includes(t)));
  }
  function veThe() {
    const ds = ketQua(), hop = document.getElementById('cac-the');
    hop.replaceChildren(...(ds.length ? ds.map((h) => el('button', { className: 'the' + (h.ma === S.mo ? ' chon' : ''), onclick: () => mo(h.ma) },
      el('span', { className: 'dong' }, el('b', {}, h.ten), el('span', { className: mauTT(h.tt) }, h.tt)),
      el('span', { className: 'dong nho' }, el('span', {}, h.viTri), el('span', {}, 'Nộp ' + ngay(h.luc))),
      el('span', { className: 'dong nho' },
        el('span', {}, [h.cv ? 'Có CV' : 'Không có CV', h.traLoi.some(Boolean) ? 'trả lời ' + h.traLoi.filter(Boolean).length + '/' + soCau(h) + ' câu' : 'chưa trả lời'].join(', ')),
        treHan(h) ? el('span', { className: 'tre' }, 'Quá hạn gọi') : h.phuTrach ? el('span', {}, h.phuTrach) : null)))
      : [el('p', { className: 'cho' }, S.tab === 'cho' ? 'Không có hồ sơ nào đang chờ.' : 'Không có hồ sơ phù hợp.')]));
  }
  function ve() {
    if (!S.d) return;
    const d = S.d, cho = d.hoSo.filter(LOC.cho[1]).length;
    document.title = (cho ? '(' + cho + ') ' : '') + 'Hồ sơ ứng viên Thành Tâm';
    try { cho ? navigator.setAppBadge?.(cho) : navigator.clearAppBadge?.(); } catch (_) { /* máy không hỗ trợ */ }
    const cuon = document.querySelector('.ds')?.scrollTop || 0;
    const chon = (nhan, gt, ds, doi) => el('select', { className: 'o', ariaLabel: nhan, onchange: (e) => { doi(e.target.value); veThe(); } },
      el('option', { value: '' }, nhan), ds.map((x) => el('option', { value: x, selected: x === gt }, x)));
    const h = d.hoSo.find((x) => x.ma === S.mo);
    const banner = veBanner(), cvCu = document.getElementById('cv');
    $app.replaceChildren(
      el('header', {}, el('h1', {}, 'Hồ sơ ứng viên'),
        el('button', { onclick: (e) => voiNut(e.currentTarget, async () => { await tai(); bao('Đã cập nhật.'); }) }, 'Tải lại'),
        el('button', { onclick: dangXuat }, 'Thoát')),
      el('div', { className: 'khung' + (h ? ' mo-ct' : '') + (banner ? ' co-tb' : '') }, banner,
        el('div', { className: 'hai' },
          el('div', { className: 'ds' },
            el('div', { className: 'tabs' }, Object.entries(LOC).map(([k, [ten, loc]]) => el('button', { ariaPressed: String(S.tab === k), onclick: () => { S.tab = k; ve(); } }, ten + ' (' + d.hoSo.filter(loc).length + ')'))),
            el('div', { className: 'loc' },
              el('input', { className: 'o', type: 'search', placeholder: 'Tìm tên, số điện thoại, mã', ariaLabel: 'Tìm hồ sơ', value: S.tim, oninput: (e) => { S.tim = e.target.value; veThe(); } }),
              chon('Mọi vị trí', S.viTri, ['Bán hàng', 'Kỹ thuật', 'Truyền thông'], (v) => { S.viTri = v; }),
              chon('Mọi trạng thái', S.tt, d.trangThai, (v) => { S.tt = v; })),
            el('div', { id: 'cac-the' })),
          h ? veChiTiet(h) : el('main', { className: 'ct trong-ct' }, el('p', { className: 'cho' }, 'Chọn một hồ sơ bên trái để xem.')))));
    veThe();
    const m = document.querySelector('.ds'); if (m) m.scrollTop = cuon;
    if (h && h.cv) { if (cvCu && cvCu.xong === h.ma) document.getElementById('cv').replaceWith(cvCu); else hienCv(h); }
  }

  /* ---------- Chi tiết ---------- */
  const mo = (ma) => { if (location.hash.slice(1) === ma) { S.mo = ma; ve(); } else location.hash = ma; };
  function capNhat(nut, h, them, xong) {
    return voiNut(nut, async () => {
      try { S.d = await goi('capNhat', { ma: h.ma, ...them }); }
      catch (e) {
        if (e.daCoNguoi) { await tai(); bao(e.message); return; }
        throw e;
      }
      if (xong) xong(); ve();
    });
  }
  function veChiTiet(h) {
    const toi = S.d.toi.ten, laToi = h.phuTrach === toi, cau = CAU[h.viTri] || [];
    const dt = (k, v, cls) => v ? [el('dt', {}, k), el('dd', cls ? { className: cls } : {}, v)] : [];
    const oHen = el('input', { className: 'o', type: 'datetime-local', value: gioMay(h.hen) });
    const nhanHen = el('label', { hidden: h.tt !== 'Hẹn gặp' }, 'Ngày giờ hẹn', oHen);
    const oTT = el('select', { className: 'o', onchange: () => { nhanHen.hidden = oTT.value !== 'Hẹn gặp'; } }, S.d.trangThai.map((t) => el('option', { value: t, selected: t === h.tt }, t)));
    const oGhi = el('textarea', { className: 'o', id: 'o-ghi', ariaLabel: 'Ghi chú mới', placeholder: 'Ví dụ: đã gọi, hẹn chiều mai ghé cửa hàng', value: S.nhap[h.ma] || '', maxLength: 1000, oninput: () => { S.nhap[h.ma] = oGhi.value; } });
    const links = h.link.split(/\s+/).filter(Boolean).map((l) => /^https?:\/\//i.test(l) ? el('a', { href: l, target: '_blank', rel: 'noopener noreferrer' }, l) : l).flatMap((x, i) => i ? ['\n', x] : [x]);
    return el('main', { className: 'ct' },
      el('button', { className: 'vien ve xl', onclick: () => { history.length > 1 && S.quaDs ? history.back() : (location.hash = ''); } }, 'Về danh sách'),
      el('h2', {}, h.ten),
      el('div', {}, h.viTri + ', ' + h.sdt + '  ', el('span', { className: mauTT(h.tt) }, h.tt)),
      treHan(h) ? el('div', { className: 'tre' }, 'Quá hạn gọi lại từ ' + ngay(h.han)) : CHUA_GOI.includes(h.tt) ? el('div', { className: 'nho' }, 'Cần gọi trước ' + ngay(h.han)) : null,
      !h.phuTrach ? el('button', { className: 'nut to', onclick: (e) => capNhat(e.currentTarget, h, { viec: 'tiepNhan' }, () => bao('Bạn đã tiếp nhận hồ sơ. Giờ gọi cho ứng viên nhé.')) }, 'Tiếp nhận hồ sơ')
        : el('p', { className: 'nho' }, laToi ? 'Bạn đang phụ trách hồ sơ này.' : 'Người phụ trách: ' + h.phuTrach + '. ',
          laToi ? null : el('button', { className: 'chu xl', onclick: (e) => { if (confirm('Chuyển hồ sơ này từ ' + h.phuTrach + ' sang bạn?')) capNhat(e.currentTarget, h, { viec: 'tiepNhan', chuyen: true }); } }, 'Chuyển sang tôi')),
      el('div', { className: 'lh' },
        el('a', { className: 'vien', href: 'tel:' + h.sdt }, 'Gọi điện'),
        el('a', { className: 'vien', href: 'https://zalo.me/' + encodeURIComponent(h.sdt), target: '_blank', rel: 'noopener noreferrer' }, 'Nhắn Zalo'),
        el('button', { className: 'vien', onclick: () => navigator.clipboard.writeText(h.sdt).then(() => bao('Đã chép số ' + h.sdt), () => bao('Số điện thoại: ' + h.sdt)) }, 'Chép số')),
      h.phuTrach && el('section', { className: 'xl' }, el('h3', {}, 'Cập nhật kết quả'),
        el('div', { className: 'hang' }, el('label', {}, 'Trạng thái', oTT), nhanHen,
          el('button', { className: 'nut', onclick: (e) => capNhat(e.currentTarget, h, { viec: 'trangThai', trangThai: oTT.value, hen: oTT.value === 'Hẹn gặp' && oHen.value ? new Date(oHen.value).toISOString() : '' }, () => bao('Đã lưu trạng thái.')) }, 'Lưu')),
        el('h3', { style: 'margin-top:20px' }, 'Ghi chú'), oGhi,
        el('button', { className: 'vien', style: 'margin-top:8px', onclick: (e) => capNhat(e.currentTarget, h, { viec: 'ghiChu', noiDung: oGhi.value }, () => { delete S.nhap[h.ma]; bao('Đã lưu ghi chú.'); }) }, 'Lưu ghi chú')),
      el('section', {}, el('h3', {}, 'Thông tin'),
        el('dl', {}, dt('Mã hồ sơ', h.ma), dt('Nộp lúc', ngay(h.luc)), dt('Việc từng làm', h.viec || 'Không ghi'),
          links.length ? [el('dt', {}, 'Link video'), el('dd', {}, links)] : [], dt('Lịch hẹn', h.hen && ngay(h.hen)), dt('Ghi chú', h.ghiChu), dt('Lưu ý', h.luuY, 'tre'))),
      el('section', {}, el('h3', {}, 'Câu trả lời'),
        h.traLoi.some(Boolean) ? NHOM(h).map(([ten, tu, den], n) => [el('h4', {}, ten), cau.slice(tu, den).map((c, k) => { const i = tu + k; return el('div', { className: 'hoi' },
          el('p', {}, ([0, 5, 10][n] + k + 1) + '. ' + c + (i > 4 && i < 10 ? ' (' + CHU[i - 5] + ')' : '')),
          h.traLoi[i] ? el('div', {}, h.traLoi[i]) : el('div', { className: 'trong' }, 'Bỏ trống')); })]).flat(2)
          : el('p', { className: 'nho' }, 'Ứng viên chưa trả lời câu hỏi. Bạn có thể hỏi khi gọi điện.')),
      el('section', { id: 'phan-cv' }, el('h3', {}, 'CV'), el('div', { id: 'cv' }, el('p', { className: 'nho' }, h.cv ? 'Đang mở CV…' : 'Ứng viên không gửi CV.'))),
      el('section', {}, el('h3', {}, 'Lịch sử'),
        el('ul', { className: 'nk' }, S.d.nhatKy.filter((n) => n.ma === h.ma).map((n) => el('li', {}, el('div', {}, n.ai + ': ' + n.viec + (n.nd ? ', ' + n.nd : '')), el('div', { className: 'nho' }, ngay(n.luc)))),
          el('li', {}, el('div', {}, 'Ứng viên nộp hồ sơ'), el('div', { className: 'nho' }, ngay(h.luc))))),
      el('button', { className: 'vien xl', style: 'margin-top:22px', onclick: () => window.print() }, 'In phiếu ứng viên'));
  }
  function gioMay(s) { const d = new Date(s); return !s || isNaN(d) ? '' : new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); }

  /* ---------- CV: mở ngay trong app ---------- */
  async function hienCv(h) {
    const hop = document.getElementById('cv');
    try {
      let c = cvNho.get(h.ma);
      if (!c) {
        const r = await goi('cv', { ma: h.ma }), nhi = atob(r.data), b = new Uint8Array(nhi.length);
        for (let i = 0; i < nhi.length; i++) b[i] = nhi.charCodeAt(i);
        c = { ten: r.ten, loai: r.loai, b };
        if (cvNho.size > 4) cvNho.delete(cvNho.keys().next().value);
        cvNho.set(h.ma, c);
      }
      if (!hop.isConnected) return;
      const duoi = c.ten.split('.').pop().toLowerCase(), ra = document.createDocumentFragment();
      if (['jpg', 'jpeg', 'png'].includes(duoi)) {
        const u = URL.createObjectURL(new Blob([c.b], { type: duoi === 'png' ? 'image/png' : 'image/jpeg' }));
        ra.append(el('img', { src: u, alt: 'CV của ' + h.ten, onload: () => URL.revokeObjectURL(u), onerror: (e) => e.target.replaceWith(el('p', { className: 'nho' }, 'Ảnh này không mở được, bạn tải về để xem.')) }));
      } else if (duoi === 'pdf') {
        const pdfjs = await import('./pdf.min.mjs');
        pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', location.href).href;
        const nv = pdfjs.getDocument({ data: c.b.slice(), isEvalSupported: false }), pdf = await nv.promise, so = Math.min(pdf.numPages, 12);
        const rong = Math.min(hop.clientWidth || 360, 900) * Math.min(window.devicePixelRatio || 1, 2);
        for (let i = 1; i <= so; i++) {
          const tr = await pdf.getPage(i), v = tr.getViewport({ scale: rong / tr.getViewport({ scale: 1 }).width });
          const cv = el('canvas', { width: Math.round(v.width), height: Math.round(v.height), role: 'img', ariaLabel: 'CV trang ' + i });
          await tr.render({ canvasContext: cv.getContext('2d'), viewport: v }).promise; ra.append(cv);
        }
        if (pdf.numPages > so) ra.append(el('p', { className: 'nho' }, 'CV có ' + pdf.numPages + ' trang, tải về để xem hết.'));
        nv.destroy();
      } else if (duoi === 'docx') {
        if (!window.mammoth) await new Promise((ok, loi) => document.head.append(el('script', { src: 'mammoth.browser.min.js', onload: ok, onerror: loi })));
        const t = await mammoth.extractRawText({ arrayBuffer: c.b.slice().buffer });
        ra.append(el('pre', {}, t.value.replace(/\n{3,}/g, '\n\n').trim() || 'File Word không có chữ.'), el('p', { className: 'nho' }, 'File Word chỉ hiện phần chữ. Tải về để xem đúng trình bày và hình.'));
      } else ra.append(el('p', { className: 'nho' }, 'File .doc đời cũ không xem được trong app, bạn tải về để mở.'));
      ra.append(el('button', { className: 'vien', onclick: () => taiVe(c) }, 'Tải CV về máy'));
      if (hop.isConnected) { hop.replaceChildren(ra); hop.xong = h.ma; }
    } catch (e) {
      const c = cvNho.get(h.ma);
      if (hop.isConnected) hop.replaceChildren(el('p', { className: 'loi' }, c ? 'File CV bị lỗi, không mở được trong app.' : e.message || 'Chưa mở được CV.'),
        c ? el('button', { className: 'vien', onclick: () => taiVe(c) }, 'Tải CV về máy') : el('button', { className: 'vien', onclick: () => hienCv(h) }, 'Thử lại'));
    }
  }
  async function taiVe(c) {
    const f = new File([c.b], c.ten, { type: c.loai });
    if (navigator.standalone && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (_) { /* người dùng đóng */ } return; }
    const a = el('a', { href: URL.createObjectURL(f), download: c.ten }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  /* ---------- Thông báo ---------- */
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const daCai = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const coTB = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  function veBanner() {
    if (S.tb || S.anTB) return null;
    const an = el('button', { className: 'chu', onclick: () => { S.anTB = true; ve(); } }, 'Để sau');
    if (iOS && !daCai()) return el('div', { className: 'tb' }, el('div', {}, el('b', {}, 'Muốn nhận thông báo trên iPhone: '), 'bấm nút Chia sẻ của Safari, chọn Thêm vào MH chính, rồi mở app từ biểu tượng mới.'), an);
    if (!coTB()) return null;
    if (Notification.permission === 'denied') return el('div', { className: 'tb' }, el('div', {}, el('b', {}, 'Thông báo đang bị chặn. '), 'Vào cài đặt của máy hoặc trình duyệt, cho phép thông báo cho app này rồi mở lại.'), an);
    return el('div', { className: 'tb' }, el('div', {}, el('b', {}, 'Nhận thông báo khi có ứng viên mới')), el('button', { className: 'nut', onclick: (e) => voiNut(e.currentTarget, batTB) }, 'Bật thông báo'), an);
  }
  const khoaByte = (k) => Uint8Array.from(atob(k.replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0));
  async function dangKy() {
    await navigator.serviceWorker.register('sw.js');
    const reg = await navigator.serviceWorker.ready;
    let s = await reg.pushManager.getSubscription();
    const cu = s && s.options.applicationServerKey ? btoa(String.fromCharCode(...new Uint8Array(s.options.applicationServerKey))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : '';
    if (s && cu && cu !== S.d.khoaTB) { await s.unsubscribe(); s = null; }
    return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: khoaByte(S.d.khoaTB) });
  }
  async function batTB() {
    if (await Notification.requestPermission() !== 'granted') { ve(); throw new Error('Bạn chưa cho phép thông báo.'); }
    let s;
    try { s = await dangKy(); } catch (_) { throw new Error('Máy này chưa bật được thông báo, bạn thử lại hoặc dùng Chrome, Safari.'); }
    const r = await goi('batTB', { dk: s.toJSON(), thu: true });
    S.tb = true; ve();
    bao(r.daGui ? 'Đã bật. Máy sẽ hiện một thông báo thử.' : 'Đã đăng ký nhưng chưa gửi được thông báo thử: ' + (r.chiTiet || 'máy chủ không trả lời') + '.');
  }
  async function kiemTB() { // mỗi lần mở app: gửi lại đăng ký để không bị mất thông báo
    if (!coTB()) return;
    await navigator.serviceWorker.register('sw.js');
    if (Notification.permission !== 'granted') return;
    const s = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (!s) return;
    const moi = await dangKy();
    S.tb = true; goi('batTB', { dk: moi.toJSON() }).catch(() => {});
  }

  /* ---------- Chạy ---------- */
  async function tai() { S.d = await goi('ds'); ve(); }
  async function dangXuat() {
    if (!confirm('Thoát khỏi app trên máy này? Máy sẽ không nhận thông báo nữa.')) return;
    let endpoint = '';
    try { const s = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription(); if (s) { endpoint = s.endpoint; await s.unsubscribe(); } } catch (_) { /* chưa bật */ }
    goi('dangXuat', { endpoint }).catch(() => {});
    ghi(''); S.d = null; S.tb = false; S.nhap = {}; cvNho.clear(); veDangNhap();
  }
  const theoHash = () => { const ma = decodeURIComponent(location.hash.slice(1)); if (ma) S.quaDs = !!S.d && !S.mo; S.mo = ma; if (S.d) { ve(); if (ma) { const c = document.querySelector('.ct'); if (c) c.scrollTop = 0; scrollTo(0, 0); } } };
  addEventListener('hashchange', theoHash);
  const dangGo = () => ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  async function ngam() { // tải ngầm, chỉ vẽ lại khi có thay đổi và không ai đang gõ
    if (!S.phien || !S.d || document.hidden || dangGo()) return;
    try { const m = await goi('ds'); if (JSON.stringify(m) !== JSON.stringify(S.d) && !dangGo()) { const cu = document.querySelector('.ct')?.scrollTop, y = scrollY; S.d = m; ve(); const c = document.querySelector('.ct'); if (c && cu) c.scrollTop = cu; scrollTo(0, y); } } catch (_) { /* lần sau thử lại */ }
  }
  setInterval(ngam, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) ngam(); });
  navigator.serviceWorker?.addEventListener('message', (e) => {
    if (e.data?.viec === 'taiLai') ngam();
    if (e.data?.viec === 'mo') tai().then(() => { if (e.data.ma) mo(e.data.ma); }).catch(() => {});
  });
  S.mo = decodeURIComponent(location.hash.slice(1));
  if (!S.phien) veDangNhap();
  else tai().then(() => kiemTB()).then(() => ve()).catch((e) => { if (S.phien && !S.d) $app.replaceChildren(el('div', { className: 'cho' }, el('p', {}, e.message || 'Chưa tải được.'), el('button', { className: 'nut', onclick: () => location.reload() }, 'Thử lại'))); });
})();
