var STORAGE_KEY = 'data_beasiswa_umk';

function getData() {
  var raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveData(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  updateUI();
}

function switchTab(tab) {
  var pages = document.querySelectorAll('.page');
  var navs = document.querySelectorAll('.nav-item');
  for (var i = 0; i < pages.length; i++) { pages[i].classList.remove('active'); }
  for (var j = 0; j < navs.length; j++) { navs[j].classList.remove('active'); }
  document.getElementById('page-' + tab).classList.add('active');
  document.getElementById('nav-' + tab).classList.add('active');
  document.getElementById('pageTitle').innerText = tab.toUpperCase();
}

function simpanData(e) {
  e.preventDefault();
  var nama = document.getElementById('nama').value;
  var nim = document.getElementById('nim').value;
  var ipk = parseFloat(document.getElementById('ipk').value);
  var kehadiran = parseFloat(document.getElementById('kehadiran').value);
  var penghasilan = parseFloat(document.getElementById('penghasilan').value);
  var prestasi = parseInt(document.getElementById('prestasi').value, 10);
  var beasiswaLain = document.getElementById('beasiswaLain').value;

  var P = ipk >= 3.25;
  var Q = kehadiran >= 80;
  var R = penghasilan <= 3000000;
  var S = prestasi >= 1;
  var T = (beasiswaLain === 'T');
  var diterima = P && Q && R && S && T;

  var list = getData();
  list.unshift({ id: Date.now(), nama: nama, nim: nim, ipk: ipk, P: P, Q: Q, R: R, S: S, T: T, diterima: diterima });
  saveData(list);
  document.getElementById('formBeasiswa').reset();
  switchTab('data');
}

function hapusData(id) {
  var list = getData().filter(function(item) { return item.id !== id; });
  saveData(list);
}

function updateUI() {
  var list = getData();
  var layak = list.filter(function(i) { return i.diterima; }).length;
  document.getElementById('statTotal').innerText = list.length;
  document.getElementById('statLayak').innerText = layak;
  document.getElementById('statTidak').innerText = list.length - layak;

  var box = document.getElementById('listContainer');
  if (list.length === 0) {
    box.innerHTML = '<div class="card" style="text-align:center">Belum ada data mahasiswa.</div>';
    return;
  }

  var html = '';
  for (var i = 0; i < list.length; i++) {
    var m = list[i];
    var statusBadge = m.diterima ? '<span class="badge badge-layak">DITERIMA</span>' : '<span class="badge badge-tidak">TIDAK DITERIMA</span>';
    html += '<div class="card">' + statusBadge + '<b>' + m.nama + '</b><br><small>NIM: ' + m.nim + ' | IPK: ' + m.ipk + '</small>' +
      '<div class="eval-box">P (IPK): ' + m.P + ' | Q (Hadir): ' + m.Q + '<br>R (Gaji): ' + m.R + ' | S (Prestasi): ' + m.S + ' | T (Bebas): ' + m.T + '</div>' +
      '<button class="btn-del" onclick="hapusData(' + m.id + ')">Hapus</button></div>';
  }
  box.innerHTML = html;
}

updateUI();
