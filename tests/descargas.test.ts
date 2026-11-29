import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  construirUrlDescarga,
  detectarPlataforma,
  resolverManifiesto,
} from '../src/lib/descargas.ts';

describe('detectarPlataforma', () => {
  it('detecta Windows en escritorio', () => {
    assert.equal(
      detectarPlataforma(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
      ),
      'windows',
    );
  });

  it('detecta Linux en escritorio', () => {
    assert.equal(
      detectarPlataforma(
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
      ),
      'linux',
    );
  });

  it('trata Android como otra plataforma (no Linux de escritorio)', () => {
    assert.equal(
      detectarPlataforma(
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Mobile Safari/537.36',
      ),
      'otra',
    );
  });

  it('trata macOS e iOS como otra plataforma', () => {
    assert.equal(
      detectarPlataforma(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
      ),
      'otra',
    );
  });
});

describe('construirUrlDescarga y resolverManifiesto', () => {
  const base = 'https://pub-7a35ba0b491d4f4395a18ea9ec00a45b.r2.dev/';

  it('arma URLs relativas contra la base sin duplicar barras', () => {
    assert.equal(
      construirUrlDescarga(
        'https://descargas.versori.com',
        '/linux/1.0.1/Versori-Stock-x86_64.AppImage',
      ),
      'https://descargas.versori.com/linux/1.0.1/Versori-Stock-x86_64.AppImage',
    );
  });

  it('resuelve un manifiesto completo con Windows y Linux', () => {
    const res = resolverManifiesto(
      {
        windows: { version: '1.0.1', exe: 'Versori-Stock-Setup-1.0.1.exe' },
        linux: {
          version: '1.0.1',
          appimage: 'linux/1.0.1/Versori-Stock-x86_64.AppImage',
          deb: 'linux/1.0.1/versori-stock_1.0.1_amd64.deb',
        },
      },
      base,
    );

    assert.equal(res.windows.disponible, true);
    assert.equal(res.windows.version, '1.0.1');
    assert.equal(
      res.windows.exeUrl,
      `${base}Versori-Stock-Setup-1.0.1.exe`,
    );

    assert.equal(res.linux.disponible, true);
    assert.equal(res.linux.version, '1.0.1');
    assert.equal(
      res.linux.appimageUrl,
      `${base}linux/1.0.1/Versori-Stock-x86_64.AppImage`,
    );
    assert.equal(
      res.linux.debUrl,
      `${base}linux/1.0.1/versori-stock_1.0.1_amd64.deb`,
    );
    assert.equal(res.linux.debNombre, 'versori-stock_1.0.1_amd64.deb');
  });

  it('tolera manifiesto vacío o con una sola plataforma sin enlaces rotos', () => {
    const soloWin = resolverManifiesto(
      { windows: { version: '1.0.0', exe: 'Versori-Stock-Setup-1.0.0.exe' } },
      base,
    );
    assert.equal(soloWin.windows.disponible, true);
    assert.equal(soloWin.linux.disponible, false);

    const roto = resolverManifiesto(null, base);
    assert.equal(roto.windows.disponible, false);
    assert.equal(roto.linux.disponible, false);
  });
});
