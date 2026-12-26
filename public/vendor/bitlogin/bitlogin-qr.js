const H = function(h, g) {
  let i = h;
  const l = j[g];
  let e = null, t = 0, s = null;
  const x = [], y = {}, w = function(r, u) {
    t = i * 4 + 17, e = (function(n) {
      const c = new Array(n);
      for (let f = 0; f < n; f += 1) {
        c[f] = new Array(n);
        for (let p = 0; p < n; p += 1)
          c[f][p] = null;
      }
      return c;
    })(t), d(0, 0), d(t - 7, 0), d(0, t - 7), D(), P(), R(r, u), i >= 7 && E(r), s == null && (s = q(i, l, x)), I(s, u);
  }, d = function(r, u) {
    for (let n = -1; n <= 7; n += 1)
      if (!(r + n <= -1 || t <= r + n))
        for (let c = -1; c <= 7; c += 1)
          u + c <= -1 || t <= u + c || (0 <= n && n <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (n == 0 || n == 6) || 2 <= n && n <= 4 && 2 <= c && c <= 4 ? e[r + n][u + c] = !0 : e[r + n][u + c] = !1);
  }, _ = function() {
    let r = 0, u = 0;
    for (let n = 0; n < 8; n += 1) {
      w(!0, n);
      const c = $.getLostPoint(y);
      (n == 0 || r > c) && (r = c, u = n);
    }
    return u;
  }, P = function() {
    for (let r = 8; r < t - 8; r += 1)
      e[r][6] == null && (e[r][6] = r % 2 == 0);
    for (let r = 8; r < t - 8; r += 1)
      e[6][r] == null && (e[6][r] = r % 2 == 0);
  }, D = function() {
    const r = $.getPatternPosition(i);
    for (let u = 0; u < r.length; u += 1)
      for (let n = 0; n < r.length; n += 1) {
        const c = r[u], f = r[n];
        if (e[c][f] == null)
          for (let p = -2; p <= 2; p += 1)
            for (let A = -2; A <= 2; A += 1)
              p == -2 || p == 2 || A == -2 || A == 2 || p == 0 && A == 0 ? e[c + p][f + A] = !0 : e[c + p][f + A] = !1;
      }
  }, E = function(r) {
    const u = $.getBCHTypeNumber(i);
    for (let n = 0; n < 18; n += 1) {
      const c = !r && (u >> n & 1) == 1;
      e[Math.floor(n / 3)][n % 3 + t - 8 - 3] = c;
    }
    for (let n = 0; n < 18; n += 1) {
      const c = !r && (u >> n & 1) == 1;
      e[n % 3 + t - 8 - 3][Math.floor(n / 3)] = c;
    }
  }, R = function(r, u) {
    const n = l << 3 | u, c = $.getBCHTypeInfo(n);
    for (let f = 0; f < 15; f += 1) {
      const p = !r && (c >> f & 1) == 1;
      f < 6 ? e[f][8] = p : f < 8 ? e[f + 1][8] = p : e[t - 15 + f][8] = p;
    }
    for (let f = 0; f < 15; f += 1) {
      const p = !r && (c >> f & 1) == 1;
      f < 8 ? e[8][t - f - 1] = p : f < 9 ? e[8][15 - f - 1 + 1] = p : e[8][15 - f - 1] = p;
    }
    e[t - 8][8] = !r;
  }, I = function(r, u) {
    let n = -1, c = t - 1, f = 7, p = 0;
    const A = $.getMaskFunction(u);
    for (let B = t - 1; B > 0; B -= 2)
      for (B == 6 && (B -= 1); ; ) {
        for (let M = 0; M < 2; M += 1)
          if (e[c][B - M] == null) {
            let T = !1;
            p < r.length && (T = (r[p] >>> f & 1) == 1), A(c, B - M) && (T = !T), e[c][B - M] = T, f -= 1, f == -1 && (p += 1, f = 7);
          }
        if (c += n, c < 0 || t <= c) {
          c -= n, n = -n;
          break;
        }
      }
  }, V = function(r, u) {
    let n = 0, c = 0, f = 0;
    const p = new Array(u.length), A = new Array(u.length);
    for (let b = 0; b < u.length; b += 1) {
      const C = u[b].dataCount, L = u[b].totalCount - C;
      c = Math.max(c, C), f = Math.max(f, L), p[b] = new Array(C);
      for (let N = 0; N < p[b].length; N += 1)
        p[b][N] = 255 & r.getBuffer()[N + n];
      n += C;
      const K = $.getErrorCorrectPolynomial(L), G = Q(p[b], K.getLength() - 1).mod(K);
      A[b] = new Array(K.getLength() - 1);
      for (let N = 0; N < A[b].length; N += 1) {
        const Y = N + G.getLength() - A[b].length;
        A[b][N] = Y >= 0 ? G.getAt(Y) : 0;
      }
    }
    let B = 0;
    for (let b = 0; b < u.length; b += 1)
      B += u[b].totalCount;
    const M = new Array(B);
    let T = 0;
    for (let b = 0; b < c; b += 1)
      for (let C = 0; C < u.length; C += 1)
        b < p[C].length && (M[T] = p[C][b], T += 1);
    for (let b = 0; b < f; b += 1)
      for (let C = 0; C < u.length; C += 1)
        b < A[C].length && (M[T] = A[C][b], T += 1);
    return M;
  }, q = function(r, u, n) {
    const c = J.getRSBlocks(r, u), f = Z();
    for (let A = 0; A < n.length; A += 1) {
      const B = n[A];
      f.put(B.getMode(), 4), f.put(B.getLength(), $.getLengthInBits(B.getMode(), r)), B.write(f);
    }
    let p = 0;
    for (let A = 0; A < c.length; A += 1)
      p += c[A].dataCount;
    if (f.getLengthInBits() > p * 8)
      throw "code length overflow. (" + f.getLengthInBits() + ">" + p * 8 + ")";
    for (f.getLengthInBits() + 4 <= p * 8 && f.put(0, 4); f.getLengthInBits() % 8 != 0; )
      f.putBit(!1);
    for (; !(f.getLengthInBits() >= p * 8 || (f.put(236, 8), f.getLengthInBits() >= p * 8)); )
      f.put(17, 8);
    return V(f, c);
  };
  y.addData = function(r, u) {
    u = u || "Byte";
    let n = null;
    switch (u) {
      case "Numeric":
        n = tt(r);
        break;
      case "Alphanumeric":
        n = et(r);
        break;
      case "Byte":
        n = nt(r);
        break;
      case "Kanji":
        n = rt(r);
        break;
      default:
        throw "mode:" + u;
    }
    x.push(n), s = null;
  }, y.isDark = function(r, u) {
    if (r < 0 || t <= r || u < 0 || t <= u)
      throw r + "," + u;
    return e[r][u];
  }, y.getModuleCount = function() {
    return t;
  }, y.make = function() {
    if (i < 1) {
      let r = 1;
      for (; r < 40; r++) {
        const u = J.getRSBlocks(r, l), n = Z();
        for (let f = 0; f < x.length; f++) {
          const p = x[f];
          n.put(p.getMode(), 4), n.put(p.getLength(), $.getLengthInBits(p.getMode(), r)), p.write(n);
        }
        let c = 0;
        for (let f = 0; f < u.length; f++)
          c += u[f].dataCount;
        if (n.getLengthInBits() <= c * 8)
          break;
      }
      i = r;
    }
    w(!1, _());
  }, y.createTableTag = function(r, u) {
    r = r || 2, u = typeof u > "u" ? r * 4 : u;
    let n = "";
    n += '<table style="', n += " border-width: 0px; border-style: none;", n += " border-collapse: collapse;", n += " padding: 0px; margin: " + u + "px;", n += '">', n += "<tbody>";
    for (let c = 0; c < y.getModuleCount(); c += 1) {
      n += "<tr>";
      for (let f = 0; f < y.getModuleCount(); f += 1)
        n += '<td style="', n += " border-width: 0px; border-style: none;", n += " border-collapse: collapse;", n += " padding: 0px; margin: 0px;", n += " width: " + r + "px;", n += " height: " + r + "px;", n += " background-color: ", n += y.isDark(c, f) ? "#000000" : "#ffffff", n += ";", n += '"/>';
      n += "</tr>";
    }
    return n += "</tbody>", n += "</table>", n;
  }, y.createSvgTag = function(r, u, n, c) {
    let f = {};
    typeof arguments[0] == "object" && (f = arguments[0], r = f.cellSize, u = f.margin, n = f.alt, c = f.title), r = r || 2, u = typeof u > "u" ? r * 4 : u, n = typeof n == "string" ? { text: n } : n || {}, n.text = n.text || null, n.id = n.text ? n.id || "qrcode-description" : null, c = typeof c == "string" ? { text: c } : c || {}, c.text = c.text || null, c.id = c.text ? c.id || "qrcode-title" : null;
    const p = y.getModuleCount() * r + u * 2;
    let A, B, M, T, b = "", C;
    for (C = "l" + r + ",0 0," + r + " -" + r + ",0 0,-" + r + "z ", b += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', b += f.scalable ? "" : ' width="' + p + 'px" height="' + p + 'px"', b += ' viewBox="0 0 ' + p + " " + p + '" ', b += ' preserveAspectRatio="xMinYMin meet"', b += c.text || n.text ? ' role="img" aria-labelledby="' + U([c.id, n.id].join(" ").trim()) + '"' : "", b += ">", b += c.text ? '<title id="' + U(c.id) + '">' + U(c.text) + "</title>" : "", b += n.text ? '<description id="' + U(n.id) + '">' + U(n.text) + "</description>" : "", b += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', b += '<path d="', M = 0; M < y.getModuleCount(); M += 1)
      for (T = M * r + u, A = 0; A < y.getModuleCount(); A += 1)
        y.isDark(M, A) && (B = A * r + u, b += "M" + B + "," + T + C);
    return b += '" stroke="transparent" fill="black"/>', b += "</svg>", b;
  }, y.createDataURL = function(r, u) {
    r = r || 2, u = typeof u > "u" ? r * 4 : u;
    const n = y.getModuleCount() * r + u * 2, c = u, f = n - u;
    return ft(n, n, function(p, A) {
      if (c <= p && p < f && c <= A && A < f) {
        const B = Math.floor((p - c) / r), M = Math.floor((A - c) / r);
        return y.isDark(M, B) ? 0 : 1;
      } else
        return 1;
    });
  }, y.createImgTag = function(r, u, n) {
    r = r || 2, u = typeof u > "u" ? r * 4 : u;
    const c = y.getModuleCount() * r + u * 2;
    let f = "";
    return f += "<img", f += ' src="', f += y.createDataURL(r, u), f += '"', f += ' width="', f += c, f += '"', f += ' height="', f += c, f += '"', n && (f += ' alt="', f += U(n), f += '"'), f += "/>", f;
  };
  const U = function(r) {
    let u = "";
    for (let n = 0; n < r.length; n += 1) {
      const c = r.charAt(n);
      switch (c) {
        case "<":
          u += "&lt;";
          break;
        case ">":
          u += "&gt;";
          break;
        case "&":
          u += "&amp;";
          break;
        case '"':
          u += "&quot;";
          break;
        default:
          u += c;
          break;
      }
    }
    return u;
  }, z = function(r) {
    r = typeof r > "u" ? 2 : r;
    const n = y.getModuleCount() * 1 + r * 2, c = r, f = n - r;
    let p, A, B, M, T;
    const b = {
      "██": "█",
      "█ ": "▀",
      " █": "▄",
      "  ": " "
    }, C = {
      "██": "▀",
      "█ ": "▀",
      " █": " ",
      "  ": " "
    };
    let L = "";
    for (p = 0; p < n; p += 2) {
      for (B = Math.floor((p - c) / 1), M = Math.floor((p + 1 - c) / 1), A = 0; A < n; A += 1)
        T = "█", c <= A && A < f && c <= p && p < f && y.isDark(B, Math.floor((A - c) / 1)) && (T = " "), c <= A && A < f && c <= p + 1 && p + 1 < f && y.isDark(M, Math.floor((A - c) / 1)) ? T += " " : T += "█", L += r < 1 && p + 1 >= f ? C[T] : b[T];
      L += `
`;
    }
    return n % 2 && r > 0 ? L.substring(0, L.length - n - 1) + Array(n + 1).join("▀") : L.substring(0, L.length - 1);
  };
  return y.createASCII = function(r, u) {
    if (r = r || 1, r < 2)
      return z(u);
    r -= 1, u = typeof u > "u" ? r * 2 : u;
    const n = y.getModuleCount() * r + u * 2, c = u, f = n - u;
    let p, A, B, M;
    const T = Array(r + 1).join("██"), b = Array(r + 1).join("  ");
    let C = "", L = "";
    for (p = 0; p < n; p += 1) {
      for (B = Math.floor((p - c) / r), L = "", A = 0; A < n; A += 1)
        M = 1, c <= A && A < f && c <= p && p < f && y.isDark(B, Math.floor((A - c) / r)) && (M = 0), L += M ? T : b;
      for (B = 0; B < r; B += 1)
        C += L + `
`;
    }
    return C.substring(0, C.length - 1);
  }, y.renderTo2dContext = function(r, u) {
    u = u || 2;
    const n = y.getModuleCount();
    for (let c = 0; c < n; c++)
      for (let f = 0; f < n; f++)
        r.fillStyle = y.isDark(c, f) ? "black" : "white", r.fillRect(f * u, c * u, u, u);
  }, y;
};
H.stringToBytes = function(h) {
  const g = [];
  for (let a = 0; a < h.length; a += 1) {
    const o = h.charCodeAt(a);
    g.push(o & 255);
  }
  return g;
};
H.createStringToBytes = function(h, g) {
  const a = (function() {
    const i = it(h), l = function() {
      const s = i.read();
      if (s == -1) throw "eof";
      return s;
    };
    let e = 0;
    const t = {};
    for (; ; ) {
      const s = i.read();
      if (s == -1) break;
      const x = l(), y = l(), w = l(), d = String.fromCharCode(s << 8 | x), _ = y << 8 | w;
      t[d] = _, e += 1;
    }
    if (e != g)
      throw e + " != " + g;
    return t;
  })(), o = 63;
  return function(i) {
    const l = [];
    for (let e = 0; e < i.length; e += 1) {
      const t = i.charCodeAt(e);
      if (t < 128)
        l.push(t);
      else {
        const s = a[i.charAt(e)];
        typeof s == "number" ? (s & 255) == s ? l.push(s) : (l.push(s >>> 8), l.push(s & 255)) : l.push(o);
      }
    }
    return l;
  };
};
const k = {
  MODE_NUMBER: 1,
  MODE_ALPHA_NUM: 2,
  MODE_8BIT_BYTE: 4,
  MODE_KANJI: 8
}, j = {
  L: 1,
  M: 0,
  Q: 3,
  H: 2
}, O = {
  PATTERN000: 0,
  PATTERN001: 1,
  PATTERN010: 2,
  PATTERN011: 3,
  PATTERN100: 4,
  PATTERN101: 5,
  PATTERN110: 6,
  PATTERN111: 7
}, $ = (function() {
  const h = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ], g = 1335, a = 7973, o = 21522, i = {}, l = function(e) {
    let t = 0;
    for (; e != 0; )
      t += 1, e >>>= 1;
    return t;
  };
  return i.getBCHTypeInfo = function(e) {
    let t = e << 10;
    for (; l(t) - l(g) >= 0; )
      t ^= g << l(t) - l(g);
    return (e << 10 | t) ^ o;
  }, i.getBCHTypeNumber = function(e) {
    let t = e << 12;
    for (; l(t) - l(a) >= 0; )
      t ^= a << l(t) - l(a);
    return e << 12 | t;
  }, i.getPatternPosition = function(e) {
    return h[e - 1];
  }, i.getMaskFunction = function(e) {
    switch (e) {
      case O.PATTERN000:
        return function(t, s) {
          return (t + s) % 2 == 0;
        };
      case O.PATTERN001:
        return function(t, s) {
          return t % 2 == 0;
        };
      case O.PATTERN010:
        return function(t, s) {
          return s % 3 == 0;
        };
      case O.PATTERN011:
        return function(t, s) {
          return (t + s) % 3 == 0;
        };
      case O.PATTERN100:
        return function(t, s) {
          return (Math.floor(t / 2) + Math.floor(s / 3)) % 2 == 0;
        };
      case O.PATTERN101:
        return function(t, s) {
          return t * s % 2 + t * s % 3 == 0;
        };
      case O.PATTERN110:
        return function(t, s) {
          return (t * s % 2 + t * s % 3) % 2 == 0;
        };
      case O.PATTERN111:
        return function(t, s) {
          return (t * s % 3 + (t + s) % 2) % 2 == 0;
        };
      default:
        throw "bad maskPattern:" + e;
    }
  }, i.getErrorCorrectPolynomial = function(e) {
    let t = Q([1], 0);
    for (let s = 0; s < e; s += 1)
      t = t.multiply(Q([1, v.gexp(s)], 0));
    return t;
  }, i.getLengthInBits = function(e, t) {
    if (1 <= t && t < 10)
      switch (e) {
        case k.MODE_NUMBER:
          return 10;
        case k.MODE_ALPHA_NUM:
          return 9;
        case k.MODE_8BIT_BYTE:
          return 8;
        case k.MODE_KANJI:
          return 8;
        default:
          throw "mode:" + e;
      }
    else if (t < 27)
      switch (e) {
        case k.MODE_NUMBER:
          return 12;
        case k.MODE_ALPHA_NUM:
          return 11;
        case k.MODE_8BIT_BYTE:
          return 16;
        case k.MODE_KANJI:
          return 10;
        default:
          throw "mode:" + e;
      }
    else if (t < 41)
      switch (e) {
        case k.MODE_NUMBER:
          return 14;
        case k.MODE_ALPHA_NUM:
          return 13;
        case k.MODE_8BIT_BYTE:
          return 16;
        case k.MODE_KANJI:
          return 12;
        default:
          throw "mode:" + e;
      }
    else
      throw "type:" + t;
  }, i.getLostPoint = function(e) {
    const t = e.getModuleCount();
    let s = 0;
    for (let w = 0; w < t; w += 1)
      for (let d = 0; d < t; d += 1) {
        let _ = 0;
        const P = e.isDark(w, d);
        for (let D = -1; D <= 1; D += 1)
          if (!(w + D < 0 || t <= w + D))
            for (let E = -1; E <= 1; E += 1)
              d + E < 0 || t <= d + E || D == 0 && E == 0 || P == e.isDark(w + D, d + E) && (_ += 1);
        _ > 5 && (s += 3 + _ - 5);
      }
    for (let w = 0; w < t - 1; w += 1)
      for (let d = 0; d < t - 1; d += 1) {
        let _ = 0;
        e.isDark(w, d) && (_ += 1), e.isDark(w + 1, d) && (_ += 1), e.isDark(w, d + 1) && (_ += 1), e.isDark(w + 1, d + 1) && (_ += 1), (_ == 0 || _ == 4) && (s += 3);
      }
    for (let w = 0; w < t; w += 1)
      for (let d = 0; d < t - 6; d += 1)
        e.isDark(w, d) && !e.isDark(w, d + 1) && e.isDark(w, d + 2) && e.isDark(w, d + 3) && e.isDark(w, d + 4) && !e.isDark(w, d + 5) && e.isDark(w, d + 6) && (s += 40);
    for (let w = 0; w < t; w += 1)
      for (let d = 0; d < t - 6; d += 1)
        e.isDark(d, w) && !e.isDark(d + 1, w) && e.isDark(d + 2, w) && e.isDark(d + 3, w) && e.isDark(d + 4, w) && !e.isDark(d + 5, w) && e.isDark(d + 6, w) && (s += 40);
    let x = 0;
    for (let w = 0; w < t; w += 1)
      for (let d = 0; d < t; d += 1)
        e.isDark(d, w) && (x += 1);
    const y = Math.abs(100 * x / t / t - 50) / 5;
    return s += y * 10, s;
  }, i;
})(), v = (function() {
  const h = new Array(256), g = new Array(256);
  for (let o = 0; o < 8; o += 1)
    h[o] = 1 << o;
  for (let o = 8; o < 256; o += 1)
    h[o] = h[o - 4] ^ h[o - 5] ^ h[o - 6] ^ h[o - 8];
  for (let o = 0; o < 255; o += 1)
    g[h[o]] = o;
  const a = {};
  return a.glog = function(o) {
    if (o < 1)
      throw "glog(" + o + ")";
    return g[o];
  }, a.gexp = function(o) {
    for (; o < 0; )
      o += 255;
    for (; o >= 256; )
      o -= 255;
    return h[o];
  }, a;
})(), Q = function(h, g) {
  if (typeof h.length > "u")
    throw h.length + "/" + g;
  const a = (function() {
    let i = 0;
    for (; i < h.length && h[i] == 0; )
      i += 1;
    const l = new Array(h.length - i + g);
    for (let e = 0; e < h.length - i; e += 1)
      l[e] = h[e + i];
    return l;
  })(), o = {};
  return o.getAt = function(i) {
    return a[i];
  }, o.getLength = function() {
    return a.length;
  }, o.multiply = function(i) {
    const l = new Array(o.getLength() + i.getLength() - 1);
    for (let e = 0; e < o.getLength(); e += 1)
      for (let t = 0; t < i.getLength(); t += 1)
        l[e + t] ^= v.gexp(v.glog(o.getAt(e)) + v.glog(i.getAt(t)));
    return Q(l, 0);
  }, o.mod = function(i) {
    if (o.getLength() - i.getLength() < 0)
      return o;
    const l = v.glog(o.getAt(0)) - v.glog(i.getAt(0)), e = new Array(o.getLength());
    for (let t = 0; t < o.getLength(); t += 1)
      e[t] = o.getAt(t);
    for (let t = 0; t < i.getLength(); t += 1)
      e[t] ^= v.gexp(v.glog(i.getAt(t)) + l);
    return Q(e, 0).mod(i);
  }, o;
}, J = (function() {
  const h = [
    // L
    // M
    // Q
    // H
    // 1
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],
    // 2
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],
    // 3
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],
    // 4
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],
    // 5
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],
    // 6
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],
    // 7
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],
    // 8
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],
    // 9
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],
    // 10
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],
    // 11
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],
    // 12
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],
    // 13
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],
    // 14
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],
    // 15
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],
    // 16
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],
    // 17
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],
    // 18
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],
    // 19
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],
    // 20
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],
    // 21
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],
    // 22
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],
    // 23
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],
    // 24
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],
    // 25
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],
    // 26
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],
    // 27
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],
    // 28
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],
    // 29
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],
    // 30
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],
    // 31
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],
    // 32
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],
    // 33
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],
    // 34
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],
    // 35
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],
    // 36
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],
    // 37
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],
    // 38
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],
    // 39
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],
    // 40
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16]
  ], g = function(i, l) {
    const e = {};
    return e.totalCount = i, e.dataCount = l, e;
  }, a = {}, o = function(i, l) {
    switch (l) {
      case j.L:
        return h[(i - 1) * 4 + 0];
      case j.M:
        return h[(i - 1) * 4 + 1];
      case j.Q:
        return h[(i - 1) * 4 + 2];
      case j.H:
        return h[(i - 1) * 4 + 3];
      default:
        return;
    }
  };
  return a.getRSBlocks = function(i, l) {
    const e = o(i, l);
    if (typeof e > "u")
      throw "bad rs block @ typeNumber:" + i + "/errorCorrectionLevel:" + l;
    const t = e.length / 3, s = [];
    for (let x = 0; x < t; x += 1) {
      const y = e[x * 3 + 0], w = e[x * 3 + 1], d = e[x * 3 + 2];
      for (let _ = 0; _ < y; _ += 1)
        s.push(g(w, d));
    }
    return s;
  }, a;
})(), Z = function() {
  const h = [];
  let g = 0;
  const a = {};
  return a.getBuffer = function() {
    return h;
  }, a.getAt = function(o) {
    const i = Math.floor(o / 8);
    return (h[i] >>> 7 - o % 8 & 1) == 1;
  }, a.put = function(o, i) {
    for (let l = 0; l < i; l += 1)
      a.putBit((o >>> i - l - 1 & 1) == 1);
  }, a.getLengthInBits = function() {
    return g;
  }, a.putBit = function(o) {
    const i = Math.floor(g / 8);
    h.length <= i && h.push(0), o && (h[i] |= 128 >>> g % 8), g += 1;
  }, a;
}, tt = function(h) {
  const g = k.MODE_NUMBER, a = h, o = {};
  o.getMode = function() {
    return g;
  }, o.getLength = function(e) {
    return a.length;
  }, o.write = function(e) {
    const t = a;
    let s = 0;
    for (; s + 2 < t.length; )
      e.put(i(t.substring(s, s + 3)), 10), s += 3;
    s < t.length && (t.length - s == 1 ? e.put(i(t.substring(s, s + 1)), 4) : t.length - s == 2 && e.put(i(t.substring(s, s + 2)), 7));
  };
  const i = function(e) {
    let t = 0;
    for (let s = 0; s < e.length; s += 1)
      t = t * 10 + l(e.charAt(s));
    return t;
  }, l = function(e) {
    if ("0" <= e && e <= "9")
      return e.charCodeAt(0) - 48;
    throw "illegal char :" + e;
  };
  return o;
}, et = function(h) {
  const g = k.MODE_ALPHA_NUM, a = h, o = {};
  o.getMode = function() {
    return g;
  }, o.getLength = function(l) {
    return a.length;
  }, o.write = function(l) {
    const e = a;
    let t = 0;
    for (; t + 1 < e.length; )
      l.put(
        i(e.charAt(t)) * 45 + i(e.charAt(t + 1)),
        11
      ), t += 2;
    t < e.length && l.put(i(e.charAt(t)), 6);
  };
  const i = function(l) {
    if ("0" <= l && l <= "9")
      return l.charCodeAt(0) - 48;
    if ("A" <= l && l <= "Z")
      return l.charCodeAt(0) - 65 + 10;
    switch (l) {
      case " ":
        return 36;
      case "$":
        return 37;
      case "%":
        return 38;
      case "*":
        return 39;
      case "+":
        return 40;
      case "-":
        return 41;
      case ".":
        return 42;
      case "/":
        return 43;
      case ":":
        return 44;
      default:
        throw "illegal char :" + l;
    }
  };
  return o;
}, nt = function(h) {
  const g = k.MODE_8BIT_BYTE, a = H.stringToBytes(h), o = {};
  return o.getMode = function() {
    return g;
  }, o.getLength = function(i) {
    return a.length;
  }, o.write = function(i) {
    for (let l = 0; l < a.length; l += 1)
      i.put(a[l], 8);
  }, o;
}, rt = function(h) {
  const g = k.MODE_KANJI, a = H.stringToBytes;
  (function(l, e) {
    const t = a(l);
    if (t.length != 2 || (t[0] << 8 | t[1]) != e)
      throw "sjis not supported.";
  })("友", 38726);
  const o = a(h), i = {};
  return i.getMode = function() {
    return g;
  }, i.getLength = function(l) {
    return ~~(o.length / 2);
  }, i.write = function(l) {
    const e = o;
    let t = 0;
    for (; t + 1 < e.length; ) {
      let s = (255 & e[t]) << 8 | 255 & e[t + 1];
      if (33088 <= s && s <= 40956)
        s -= 33088;
      else if (57408 <= s && s <= 60351)
        s -= 49472;
      else
        throw "illegal char at " + (t + 1) + "/" + s;
      s = (s >>> 8 & 255) * 192 + (s & 255), l.put(s, 13), t += 2;
    }
    if (t < e.length)
      throw "illegal char at " + (t + 1);
  }, i;
}, W = function() {
  const h = [], g = {};
  return g.writeByte = function(a) {
    h.push(a & 255);
  }, g.writeShort = function(a) {
    g.writeByte(a), g.writeByte(a >>> 8);
  }, g.writeBytes = function(a, o, i) {
    o = o || 0, i = i || a.length;
    for (let l = 0; l < i; l += 1)
      g.writeByte(a[l + o]);
  }, g.writeString = function(a) {
    for (let o = 0; o < a.length; o += 1)
      g.writeByte(a.charCodeAt(o));
  }, g.toByteArray = function() {
    return h;
  }, g.toString = function() {
    let a = "";
    a += "[";
    for (let o = 0; o < h.length; o += 1)
      o > 0 && (a += ","), a += h[o];
    return a += "]", a;
  }, g;
}, ot = function() {
  let h = 0, g = 0, a = 0, o = "";
  const i = {}, l = function(t) {
    o += String.fromCharCode(e(t & 63));
  }, e = function(t) {
    if (t < 0)
      throw "n:" + t;
    if (t < 26)
      return 65 + t;
    if (t < 52)
      return 97 + (t - 26);
    if (t < 62)
      return 48 + (t - 52);
    if (t == 62)
      return 43;
    if (t == 63)
      return 47;
    throw "n:" + t;
  };
  return i.writeByte = function(t) {
    for (h = h << 8 | t & 255, g += 8, a += 1; g >= 6; )
      l(h >>> g - 6), g -= 6;
  }, i.flush = function() {
    if (g > 0 && (l(h << 6 - g), h = 0, g = 0), a % 3 != 0) {
      const t = 3 - a % 3;
      for (let s = 0; s < t; s += 1)
        o += "=";
    }
  }, i.toString = function() {
    return o;
  }, i;
}, it = function(h) {
  const g = h;
  let a = 0, o = 0, i = 0;
  const l = {};
  l.read = function() {
    for (; i < 8; ) {
      if (a >= g.length) {
        if (i == 0)
          return -1;
        throw "unexpected end of file./" + i;
      }
      const s = g.charAt(a);
      if (a += 1, s == "=")
        return i = 0, -1;
      if (s.match(/^\s$/))
        continue;
      o = o << 6 | e(s.charCodeAt(0)), i += 6;
    }
    const t = o >>> i - 8 & 255;
    return i -= 8, t;
  };
  const e = function(t) {
    if (65 <= t && t <= 90)
      return t - 65;
    if (97 <= t && t <= 122)
      return t - 97 + 26;
    if (48 <= t && t <= 57)
      return t - 48 + 52;
    if (t == 43)
      return 62;
    if (t == 47)
      return 63;
    throw "c:" + t;
  };
  return l;
}, st = function(h, g) {
  const a = h, o = g, i = new Array(h * g), l = {};
  l.setPixel = function(x, y, w) {
    i[y * a + x] = w;
  }, l.write = function(x) {
    x.writeString("GIF87a"), x.writeShort(a), x.writeShort(o), x.writeByte(128), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(255), x.writeByte(255), x.writeByte(255), x.writeString(","), x.writeShort(0), x.writeShort(0), x.writeShort(a), x.writeShort(o), x.writeByte(0);
    const y = 2, w = t(y);
    x.writeByte(y);
    let d = 0;
    for (; w.length - d > 255; )
      x.writeByte(255), x.writeBytes(w, d, 255), d += 255;
    x.writeByte(w.length - d), x.writeBytes(w, d, w.length - d), x.writeByte(0), x.writeString(";");
  };
  const e = function(x) {
    const y = x;
    let w = 0, d = 0;
    const _ = {};
    return _.write = function(P, D) {
      if (P >>> D)
        throw "length over";
      for (; w + D >= 8; )
        y.writeByte(255 & (P << w | d)), D -= 8 - w, P >>>= 8 - w, d = 0, w = 0;
      d = P << w | d, w = w + D;
    }, _.flush = function() {
      w > 0 && y.writeByte(d);
    }, _;
  }, t = function(x) {
    const y = 1 << x, w = (1 << x) + 1;
    let d = x + 1;
    const _ = s();
    for (let I = 0; I < y; I += 1)
      _.add(String.fromCharCode(I));
    _.add(String.fromCharCode(y)), _.add(String.fromCharCode(w));
    const P = W(), D = e(P);
    D.write(y, d);
    let E = 0, R = String.fromCharCode(i[E]);
    for (E += 1; E < i.length; ) {
      const I = String.fromCharCode(i[E]);
      E += 1, _.contains(R + I) ? R = R + I : (D.write(_.indexOf(R), d), _.size() < 4095 && (_.size() == 1 << d && (d += 1), _.add(R + I)), R = I);
    }
    return D.write(_.indexOf(R), d), D.write(w, d), D.flush(), P.toByteArray();
  }, s = function() {
    const x = {};
    let y = 0;
    const w = {};
    return w.add = function(d) {
      if (w.contains(d))
        throw "dup key:" + d;
      x[d] = y, y += 1;
    }, w.size = function() {
      return y;
    }, w.indexOf = function(d) {
      return x[d];
    }, w.contains = function(d) {
      return typeof x[d] < "u";
    }, w;
  };
  return l;
}, ft = function(h, g, a) {
  const o = st(h, g);
  for (let t = 0; t < g; t += 1)
    for (let s = 0; s < h; s += 1)
      o.setPixel(s, t, a(s, t));
  const i = W();
  o.write(i);
  const l = ot(), e = i.toByteArray();
  for (let t = 0; t < e.length; t += 1)
    l.writeByte(e[t]);
  return l.flush(), "data:image/gif;base64," + l;
};
H.stringToBytes;
const m = 4, ct = 0.42, S = "#14101f", ut = "#ffffff";
function lt(h, g, a) {
  const o = (l) => l < 7, i = (l) => l >= a - 7;
  return o(h) && o(g) || o(h) && i(g) || i(h) && o(g);
}
function F(h, g) {
  return `<rect x="${h + 0.5}" y="${g + 0.5}" width="6" height="6" rx="2.1" fill="none" stroke="${S}" stroke-width="1"/><rect x="${h + 2}" y="${g + 2}" width="3" height="3" rx="1.1" fill="${S}"/>`;
}
const at = /^[0-9A-Z $%*+\-./:]+$/u;
function gt(h, g = "QR code", { solid: a = !1 } = {}) {
  const o = H(0, "M");
  o.addData(h, at.test(h) ? "Alphanumeric" : "Byte"), o.make();
  const i = o.getModuleCount(), l = i + m * 2, e = [];
  if (e.push(`<rect x="0" y="0" width="${l}" height="${l}" rx="3" fill="${ut}"/>`), a) {
    let t = "";
    for (let s = 0; s < i; s++)
      for (let x = 0; x < i; x++) {
        const y = x;
        for (; x < i && o.isDark(s, x); ) x++;
        x > y && (t += `M${m + y} ${m + s}h${x - y}v1h-${x - y}z`);
      }
    return e.push(`<path d="${t}" fill="${S}"/>`), X(e, l, g);
  }
  e.push(F(m, m)), e.push(F(m + i - 7, m)), e.push(F(m, m + i - 7));
  for (let t = 0; t < i; t++)
    for (let s = 0; s < i; s++) {
      if (lt(t, s, i) || !o.isDark(t, s)) continue;
      const x = m + s + 0.5, y = m + t + 0.5;
      e.push(`<circle cx="${x}" cy="${y}" r="${ct}" fill="${S}"/>`);
    }
  return X(e, l, g);
}
function X(h, g, a) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g} ${g}" role="img" aria-label="${a}" shape-rendering="geometricPrecision">${h.join("")}</svg>`;
}
export {
  gt as renderQrSvg
};
