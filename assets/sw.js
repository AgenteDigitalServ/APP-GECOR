/* APP GECOR — service worker (instalável e offline)
   No GitHub Pages este arquivo fica na raiz do repositório, com escopo
   /APP-GECOR/, e controla o app inteiro. A cópia em assets/ é idêntica e
   serve de reserva onde a raiz não é servida; todos os caminhos são
   resolvidos a partir da localização do próprio arquivo.

   Estratégia:
   - Página (HTML): rede primeiro, com o cache como reserva offline.
   - Arquivos do app: cache primeiro.
   - Pré-cache leve na instalação: página, ícones, pôsteres, legendas,
     transcrições e textos oficiais das normas.
   - Vídeos e PDFs das normas entram no cache sob demanda, no primeiro
     acesso, para não baixar dezenas de MB de uma vez. */
'use strict';

var VERSAO = 'v3';
var CACHE_PRE = 'app-gecor-' + VERSAO + '-precache';
var CACHE_RUNTIME = 'app-gecor-' + VERSAO + '-runtime';
var CACHES_ATUAIS = [CACHE_PRE, CACHE_RUNTIME];

/* Base do app: caminho deste arquivo sem 'sw.js' ou 'assets/sw.js'. */
var BASE = self.location.pathname.replace(/(assets\/)?sw\.js$/, '');

var PRECACHE = [
  'index.html',
  'assets/manifest.webmanifest',
  'assets/auditoria-interna-completo.jpg',
  'assets/auditoria-interna-completo.txt',
  'assets/auditoria-interna-completo.vtt',
  'assets/compliance-completo.jpg',
  'assets/compliance-completo.txt',
  'assets/compliance-completo.vtt',
  'assets/cibernetica-completo.jpg',
  'assets/cibernetica-completo.txt',
  'assets/cibernetica-completo.vtt',
  'assets/controles-completo.jpg',
  'assets/controles-completo.txt',
  'assets/controles-completo.vtt',
  'assets/controles-curto.jpg',
  'assets/controles-curto.txt',
  'assets/controles-curto.vtt',
  'assets/favicon.png',
  'assets/governanca-completo.jpg',
  'assets/governanca-completo.txt',
  'assets/governanca-completo.vtt',
  'assets/gir-completo.jpg',
  'assets/gir-completo.txt',
  'assets/gir-completo.vtt',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/icon-maskable-192.png',
  'assets/icon-maskable-512.png',
  'assets/norma-139.txt',
  'assets/norma-3978.txt',
  'assets/norma-4001.txt',
  'assets/norma-44.txt',
  'assets/norma-4557.txt',
  'assets/norma-4893.txt',
  'assets/norma-4595.txt',
  'assets/norma-4879.txt',
  'assets/norma-4943.txt',
  'assets/norma-4945.txt',
  'assets/norma-4968.txt',
  'assets/norma-5089.txt',
  'assets/norma-conjunta-6.txt',
  'assets/norma-lei-9613.txt',
  'assets/og-image.png',
  'assets/pldft-completo.jpg',
  'assets/pldft-completo.txt',
  'assets/pldft-completo.vtt',
  'assets/prsac-completo.jpg',
  'assets/prsac-completo.txt',
  'assets/prsac-completo.vtt',
  'assets/ras-apetite-riscos.jpg',
  'assets/ras-apetite-riscos.txt',
  'assets/ras-apetite-riscos.vtt',
  'assets/riscos-completo.jpg',
  'assets/riscos-completo.txt',
  'assets/riscos-completo.vtt',
  'assets/riscos-curto.jpg',
  'assets/riscos-curto.txt',
  'assets/riscos-curto.vtt'
];

function urlBase(caminho) {
  return new URL(BASE + caminho, self.location.origin).href;
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_PRE).then(function (cache) {
      /* Um arquivo que falhe não impede os demais de entrar no cache. */
      return Promise.all(PRECACHE.map(function (caminho) {
        return cache.add(urlBase(caminho)).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(nomes.map(function (nome) {
        /* Versão nova limpa os caches das versões anteriores. */
        if (nome.indexOf('app-gecor-') === 0 && CACHES_ATUAIS.indexOf(nome) === -1) {
          return caches.delete(nome);
        }
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Página: rede primeiro (sempre a versão mais nova); offline, o cache. */
function redePrimeiro(req) {
  return fetch(req).then(function (resp) {
    if (resp && resp.ok) {
      var copia = resp.clone();
      caches.open(CACHE_RUNTIME).then(function (cache) {
        return cache.put(req.url, copia);
      }).catch(function () {});
    }
    return resp;
  }).catch(function () {
    return caches.match(req.url, { ignoreSearch: true }).then(function (cached) {
      return cached || caches.match(urlBase('index.html'));
    });
  });
}

/* Arquivo inteiro guardado em segundo plano quando ele chega em partes
   (vídeo e PDF são pedidos por trechos pelo navegador). */
var guardando = {};
function guardarInteiro(url, event) {
  if (guardando[url]) return;
  guardando[url] = true;
  var promessa = caches.open(CACHE_RUNTIME).then(function (cache) {
    return cache.add(url);
  }).catch(function () {}).then(function () { delete guardando[url]; });
  if (event) event.waitUntil(promessa);
}

/* Responde ao pedido por trecho (Range) a partir do arquivo em cache,
   para o vídeo tocar e avançar offline. */
function respostaParcial(cached, range) {
  return cached.clone().arrayBuffer().then(function (buffer) {
    var total = buffer.byteLength;
    var m = /bytes=(\d*)-(\d*)/.exec(range || '');
    if (!m) return cached;
    var inicio, fim;
    if (m[1] === '' && m[2] !== '') {
      inicio = Math.max(total - parseInt(m[2], 10), 0);
      fim = total - 1;
    } else {
      inicio = parseInt(m[1] || '0', 10);
      fim = m[2] === '' ? total - 1 : Math.min(parseInt(m[2], 10), total - 1);
    }
    if (isNaN(inicio) || inicio > fim || inicio >= total) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': 'bytes */' + total }
      });
    }
    var headers = new Headers();
    var tipo = cached.headers.get('Content-Type');
    if (tipo) headers.set('Content-Type', tipo);
    headers.set('Content-Range', 'bytes ' + inicio + '-' + fim + '/' + total);
    headers.set('Content-Length', String(fim - inicio + 1));
    headers.set('Accept-Ranges', 'bytes');
    return new Response(buffer.slice(inicio, fim + 1), { status: 206, headers: headers });
  }).catch(function () { return cached; });
}

/* Arquivos: cache primeiro; o que falta vem da rede e fica guardado. */
function cachePrimeiro(req, event) {
  var range = req.headers.get('range');
  return caches.match(req.url, { ignoreSearch: true }).then(function (cached) {
    if (cached) {
      return range ? respostaParcial(cached, range) : cached;
    }
    return fetch(req).then(function (resp) {
      if (resp && (resp.status === 200 || resp.type === 'opaque')) {
        var copia = resp.clone();
        event.waitUntil(caches.open(CACHE_RUNTIME).then(function (cache) {
          return cache.put(req.url, copia);
        }).catch(function () {}));
      } else if (resp && resp.status === 206) {
        guardarInteiro(req.url, event);
      }
      return resp;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  if (url.origin !== self.location.origin) {
    /* Fontes do Google em cache sob demanda: tipografia também offline. */
    if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
      event.respondWith(cachePrimeiro(req, event));
    }
    return;
  }
  if (url.pathname.indexOf(BASE) !== 0) return;

  var ehPagina = req.mode === 'navigate' || url.pathname === BASE ||
                 /\.html?$/i.test(url.pathname);
  if (ehPagina) {
    event.respondWith(redePrimeiro(req));
  } else {
    event.respondWith(cachePrimeiro(req, event));
  }
});
