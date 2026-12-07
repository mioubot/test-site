/* Dessins réalistes des pneus (vue 3/4), générés dans le navigateur.
   Une vraie photo dans le dossier "photos" remplace automatiquement le dessin. */
(function () {
  const f = v => v.toFixed(1);

  function tire(o) {
    const { kind, brand, model, w, h, rim, pat, cx0, cy, R, uid, size } = o;
    const sw = w * h / 100, rimmm = rim * 25.4, overall = rimmm + 2 * sw;
    const hole = rimmm / overall;
    const cosphi = 0.56, sinphi = Math.sqrt(1 - cosphi * cosphi);
    const rx = R * cosphi;
    let d = w * sinphi * 2 * R / overall;
    if (kind === "moto") d *= 0.95;
    const cx = cx0 - d / 2;
    const s = R / 150;
    const g = [];
    const a = x => g.push(x);
    const rr = (hole + 1) / 2;

    a(`<defs>
<radialGradient id="sw${uid}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#46494f"/><stop offset=".55" stop-color="#2a2d31"/><stop offset="1" stop-color="#151618"/></radialGradient>
<linearGradient id="tr${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".22" stop-color="#000" stop-opacity=".12"/><stop offset=".42" stop-color="#fff" stop-opacity=".08"/><stop offset=".7" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient>
<linearGradient id="hl${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b0c0d"/><stop offset="1" stop-color="#2e3135"/></linearGradient>
<clipPath id="band${uid}"><ellipse cx="${f(cx + d)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(R)}"/><rect x="${f(cx)}" y="${f(cy - R)}" width="${f(d)}" height="${f(2 * R)}"/></clipPath>
<clipPath id="fh${uid}"><ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx * hole)}" ry="${f(R * hole)}"/></clipPath>
<mask id="m${uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="2000" height="2000"><rect width="2000" height="2000" fill="#fff"/><ellipse cx="${f(cx + d)}" cy="${f(cy)}" rx="${f(rx * hole * .97)}" ry="${f(R * hole * .97)}" fill="#000" clip-path="url(#fh${uid})"/></mask>
<path id="tp${uid}" d="M${f(cx - rx * (rr + .02))} ${f(cy)}A${f(rx * (rr + .02))} ${f(R * (rr + .02))} 0 0 1 ${f(cx + rx * (rr + .02))} ${f(cy)}"/>
<path id="bp${uid}" d="M${f(cx - rx * (rr + .05))} ${f(cy)}A${f(rx * (rr + .05))} ${f(R * (rr + .05))} 0 0 0 ${f(cx + rx * (rr + .05))} ${f(cy)}"/>
</defs><g mask="url(#m${uid})"><g clip-path="url(#band${uid})"><rect x="${f(cx - rx)}" y="${f(cy - R)}" width="${f(2 * rx + d + 2)}" height="${f(2 * R)}" fill="#202226"/>`);

    const pt = (th, fr) => { const t = th * Math.PI / 180; return [cx + fr * d + rx * Math.cos(t), cy + R * Math.sin(t)]; };
    const poly = (pts, wd, col = "#0a0b0c", op = 1) =>
      a(`<path d="M${pts.map(p => f(p[0]) + " " + f(p[1])).join(" L")}" fill="none" stroke="${col}" stroke-width="${wd.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`);
    const range = (x, y, st) => { const r = []; for (let i = x; i <= y; i += st) r.push(i); return r; };
    const W = o.wear || 1;
    const circ = (fr, wd) => poly(range(-90, 90, 3).map(t => pt(t, fr)), wd * W);
    const lat = (th, segs, base) => {
      const cw = Math.max(.35, Math.abs(Math.cos(th * Math.PI / 180)));
      poly(segs.map(([o, fr]) => pt(th + o, fr)), base * W * (.5 + .6 * cw));
    };

    if (pat === "ete") {
      [.27, .5, .73].forEach(fr => circ(fr, 6 * s));
      range(-88, 88, 6).forEach(th => {
        lat(th, [[0, 0], [2, .2]], 2.6 * s); lat(th + 3, [[0, .8], [2, 1]], 2.6 * s);
        lat(th + 1, [[0, .33], [1.5, .44]], 1.2 * s); lat(th + 4, [[0, .56], [1.5, .67]], 1.2 * s);
      });
    } else if (pat === "hiver") {
      [.34, .66].forEach(fr => circ(fr, 3.6 * s));
      range(-88, 88, 5).forEach(th => {
        lat(th, [[0, 0], [1.2, .3], [.5, .5], [1.6, .7], [1.2, 1]], 3.2 * s);
        [1.7, 3.3].forEach(k => {
          lat(th + k, [[0, .04], [.6, .12], [0, .2], [.6, .28]], .9 * s);
          lat(th + k, [[0, .4], [.6, .46], [0, .53], [.6, .6]], .9 * s);
          lat(th + k, [[0, .72], [.6, .8], [0, .88], [.6, .96]], .9 * s);
        });
      });
    } else if (pat === "4s") {
      circ(.5, 1.6 * s);
      range(-92, 88, 6).forEach(th => {
        lat(th, [[0, 0], [5, .46]], 3.4 * s); lat(th, [[5, .54], [0, 1]], 3.4 * s);
        lat(th + 3, [[0, .1], [3.5, .42]], 1 * s); lat(th + 3, [[3.5, .58], [0, .9]], 1 * s);
      });
    } else if (pat === "sport") {
      range(-90, 89, 16).forEach(th => {
        lat(th, [[0, .12], [9, .42]], 3.2 * s); lat(th + 8, [[0, .88], [9, .58]], 3.2 * s);
        lat(th + 4, [[0, .47], [3, .53]], 2 * s);
      });
    } else if (pat === "trail") {
      range(-90, 89, 10).forEach(th => {
        lat(th, [[0, .05], [3, .38]], 5.5 * s); lat(th + 5, [[0, .95], [3, .62]], 5.5 * s);
        lat(th + 2, [[0, .45], [1, .55]], 4 * s);
      });
    } else if (pat === "scooter") {
      range(-90, 89, 12).forEach(th => {
        lat(th, [[0, .1], [4, .3], [2, .5], [6, .7], [4, .9]], 3 * s);
        lat(th + 6, [[0, .2], [2, .35]], 2 * s); lat(th + 6, [[0, .65], [2, .8]], 2 * s);
      });
    }
    a(`<rect x="${f(cx - rx)}" y="${f(cy - R)}" width="${f(2 * rx + d + 2)}" height="${f(2 * R)}" fill="url(#tr${uid})"/>`);
    if (kind === "moto") poly(range(-90, 90, 3).map(t => pt(t, .5)), d * .35, "#fff", .05);
    else { poly(range(-90, 90, 3).map(t => pt(t, .03)), 3 * s, "#000", .45); poly(range(-90, 90, 3).map(t => pt(t, .97)), 3 * s, "#000", .45); }
    a(`</g>`);

    const fs = kind === "voiture" ? R * .105 : R * .085;
    a(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(R)}" fill="url(#sw${uid})"/>
<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx * .985)}" ry="${f(R * .985)}" fill="none" stroke="#5a5f66" stroke-width="${(1.4 * s).toFixed(2)}" opacity=".55"/>
<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx * (hole + .07))}" ry="${f(R * (hole + .07))}" fill="none" stroke="#4b4f55" stroke-width="${s.toFixed(2)}" opacity=".7"/>
<text font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="${f(fs)}" letter-spacing="${f(fs * .12)}" fill="#80858c"><textPath href="#tp${uid}" startOffset="50%" text-anchor="middle">${brand.toUpperCase()}</textPath></text>
<text font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${f(fs * .62)}" letter-spacing="${f(fs * .05)}" fill="#6c7178"><textPath href="#bp${uid}" startOffset="50%" text-anchor="middle">${model.toUpperCase()}  ·  ${size}</textPath></text>
<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx * hole)}" ry="${f(R * hole)}" fill="url(#hl${uid})"/>
<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx * hole)}" ry="${f(R * hole)}" fill="none" stroke="#5b6067" stroke-width="${(2 * s).toFixed(2)}"/>
<path d="M${f(cx - rx * .86)} ${f(cy - R * .25)}A${f(rx * .9)} ${f(R * .9)} 0 0 1 ${f(cx - rx * .1)} ${f(cy - R * .89)}" fill="none" stroke="#fff" stroke-width="${(7 * s).toFixed(1)}" stroke-linecap="round" opacity=".08"/></g>`);
    return { svg: g.join(""), cx, d, rx };
  }

  function shadow(cx, cy, w, uid, op = .35) {
    return `<defs><radialGradient id="sh${uid}"><stop offset="0" stop-color="#000" stop-opacity="${op}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(w)}" ry="${f(w * .12)}" fill="url(#sh${uid})"/>`;
  }
  const uri = svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

  /* p : produit du catalogue (t, b, n, w, h, r, size, cat) */
  window.tireImage = function (p) {
    const pat = { "4 saisons": "4s", "Hiver": "hiver", "Été": "ete", "Sport & Route": "sport", "Trail": "trail", "Scooter": "scooter", "Moto": "sport" }[p.cat] || "ete";
    const wear = p.mm ? Math.max(.4, Math.min(1, p.mm / (p.t === "moto" ? 6 : 8))) : 1;
    const W = 480, H = 360, R = 150, cy = 172;
    const t = tire({ kind: p.t, brand: p.b, model: p.n.replace(/\s*\(.*\)/, ""), w: +p.w, h: +p.h, rim: +p.r, pat, wear, cx0: W / 2, cy, R, uid: "p" + p.id, size: p.size });
    return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${shadow(W / 2 + t.d / 2, cy + R + 4, t.rx + t.d + 30, "p")}${t.svg}</svg>`);
  };

  window.heroImage = function () {
    const W = 640, H = 520;
    const b2 = tire({ kind: "voiture", brand: "pneushop04", model: "Hiver", w: 205, h: 55, rim: 16, pat: "hiver", cx0: 190, cy: 300, R: 165, uid: "h2", size: "205/55 R16" });
    const b1 = tire({ kind: "voiture", brand: "pneushop04", model: "4 saisons", w: 225, h: 45, rim: 18, pat: "4s", cx0: 430, cy: 250, R: 190, uid: "h1", size: "225/45 R18" });
    return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${shadow(330, 472, 270, "s", .55)}${b2.svg}${b1.svg}</svg>`);
  };
})();
