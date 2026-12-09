var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var APP_VERSION = "1.0.1";
(function() {
  var P = Array.prototype, S = String.prototype, O = Object;
  function def(o, k, f) {
    if (!o[k]) {
      try {
        O.defineProperty(o, k, { value: f, writable: true, configurable: true });
      } catch (e) {
        o[k] = f;
      }
    }
  }
  def(P, "includes", function(x, i) {
    return this.indexOf(x, i) >= 0;
  });
  def(P, "find", function(f, t) {
    for (var i = 0; i < this.length; i++) if (f.call(t, this[i], i, this)) return this[i];
  });
  def(P, "findIndex", function(f, t) {
    for (var i = 0; i < this.length; i++) if (f.call(t, this[i], i, this)) return i;
    return -1;
  });
  def(P, "flat", function(d) {
    d = d === void 0 ? 1 : d;
    return (function fl(a, n) {
      return a.reduce(function(r, x) {
        return r.concat(Array.isArray(x) && n > 0 ? fl(x, n - 1) : [x]);
      }, []);
    })(this, d);
  });
  def(P, "flatMap", function(f, t) {
    return this.map(f, t).flat(1);
  });
  def(S, "includes", function(x, i) {
    return this.indexOf(x, i) >= 0;
  });
  def(S, "startsWith", function(x, i) {
    i = i || 0;
    return this.substr(i, x.length) === x;
  });
  def(S, "endsWith", function(x, l) {
    var s = l === void 0 ? this : this.substr(0, l);
    return s.slice(s.length - x.length) === x;
  });
  def(S, "padStart", function(n, c) {
    var s = String(this);
    c = c === void 0 ? " " : String(c);
    while (s.length < n) s = c + s;
    return s.length > n && c.length > 1 ? s.slice(s.length - n) : s;
  });
  def(S, "padEnd", function(n, c) {
    var s = String(this);
    c = c === void 0 ? " " : String(c);
    while (s.length < n) s = s + c;
    return s.slice(0, Math.max(n, String(this).length));
  });
  def(S, "repeat", function(n) {
    return new Array(n + 1).join(this);
  });
  def(S, "replaceAll", function(a, b) {
    return typeof a === "string" ? this.split(a).join(b) : this.replace(a, b);
  });
  def(O, "entries", function(o) {
    return O.keys(o).map(function(k) {
      return [k, o[k]];
    });
  });
  def(O, "values", function(o) {
    return O.keys(o).map(function(k) {
      return o[k];
    });
  });
  def(O, "fromEntries", function(it) {
    var r = {};
    Array.from(it).forEach(function(e) {
      r[e[0]] = e[1];
    });
    return r;
  });
  def(O, "assign", function(t) {
    for (var i = 1; i < arguments.length; i++) {
      var s = arguments[i];
      if (s) {
        for (var k in s) if (O.prototype.hasOwnProperty.call(s, k)) t[k] = s[k];
      }
    }
    return t;
  });
  def(Math, "trunc", function(x) {
    return x < 0 ? Math.ceil(x) : Math.floor(x);
  });
  def(Number, "isFinite", function(x) {
    return typeof x === "number" && isFinite(x);
  });
  def(Number, "isInteger", function(x) {
    return typeof x === "number" && isFinite(x) && Math.floor(x) === x;
  });
  def(Number, "isNaN", function(x) {
    return x !== x;
  });
  var E = window.Element && Element.prototype;
  if (E) {
    if (!E.matches) E.matches = E.msMatchesSelector || E.webkitMatchesSelector;
    if (!E.closest) E.closest = function(s) {
      var e = this;
      while (e && e.nodeType === 1) {
        if (e.matches(s)) return e;
        e = e.parentNode;
      }
      return null;
    };
  }
  if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = P.forEach;
  if (!window.Promise) {
    document.addEventListener("DOMContentLoaded", function() {
      document.body.innerHTML = '<p style="padding:24px;font:16px sans-serif;direction:rtl">\u0645\u0631\u0648\u0631\u06AF\u0631 \u0634\u0645\u0627 \u062E\u06CC\u0644\u06CC \u0642\u062F\u06CC\u0645\u06CC \u0627\u0633\u062A. \u0644\u0637\u0641\u0627\u064B \u0633\u06CC\u0633\u062A\u0645\u200C\u0639\u0627\u0645\u0644 \u06CC\u0627 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0631\u0627 \u0628\u0647\u200C\u0631\u0648\u0632 \u06A9\u0646\u06CC\u062F.</p>';
    });
  }
})();
(function() {
  try {
    var d = document.createElement("div");
    d.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden";
    d.appendChild(document.createElement("div"));
    d.appendChild(document.createElement("div"));
    document.documentElement.appendChild(d);
    var ok = d.scrollHeight === 1;
    document.documentElement.removeChild(d);
    if (!ok || /[?&]nogap\b/.test(location.search)) document.documentElement.className += " nogap";
  } catch (e) {
    document.documentElement.className += " nogap";
  }
})();
var LS = (function() {
  try {
    localStorage.setItem("__t", "1");
    localStorage.removeItem("__t");
    return localStorage;
  } catch (e) {
    var m = {};
    return { getItem: function(k) {
      return k in m ? m[k] : null;
    }, setItem: function(k, v) {
      m[k] = String(v);
    }, removeItem: function(k) {
      delete m[k];
    } };
  }
})();
var API_URL = window.APP_CONFIG && window.APP_CONFIG.API_URL || "";
var AUTH = { token: "", user: null, perms: {} };
function apiErr(code, msg) {
  var e = new Error(msg);
  e.code = code;
  return e;
}
function api(action, data) {
  return new Promise(function(resolve, reject) {
    if (!API_URL || /PASTE_|^$/.test(API_URL)) {
      reject(apiErr("noconfig", "\u0622\u062F\u0631\u0633 \u0633\u0631\u0648\u0631 \u062F\u0631 config.js \u062A\u0646\u0638\u06CC\u0645 \u0646\u0634\u062F\u0647"));
      return;
    }
    var body = {};
    if (data) for (var k in data) body[k] = data[k];
    body.action = action;
    if (AUTH.token) body.token = AUTH.token;
    var x = new XMLHttpRequest();
    x.open("POST", API_URL, true);
    x.setRequestHeader("Content-Type", "text/plain;charset=utf-8");
    x.timeout = 45e3;
    x.onload = function() {
      var j;
      try {
        j = JSON.parse(x.responseText);
      } catch (e) {
        reject(apiErr("badresp", "\u067E\u0627\u0633\u062E \u0633\u0631\u0648\u0631 \u0642\u0627\u0628\u0644\u200C\u0641\u0647\u0645 \u0646\u06CC\u0633\u062A"));
        return;
      }
      if (j && j.ok) resolve(j);
      else {
        if (j && j.error === "auth" && action !== "login") authLost(j.message);
        reject(apiErr(j && j.error || "server", j && j.message || "\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631"));
      }
    };
    x.onerror = x.ontimeout = function() {
      reject(apiErr("network", "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F"));
    };
    x.send(JSON.stringify(body));
  });
}
function authLost(msg) {
  LS.removeItem("pk_auth");
  LS.removeItem("pk_cache");
  try {
    sessionStorage.setItem("pk_msg", msg || "\u062F\u0648\u0628\u0627\u0631\u0647 \u0648\u0627\u0631\u062F \u0634\u0648");
  } catch (e) {
  }
  location.reload();
}
window.__can = function(p) {
  return !!(AUTH.user && AUTH.user.perms.indexOf(p) >= 0);
};
var COLS = ["clinics", "requests", "invoices", "settings"];
var DB = { cols: {}, ver: {}, revs: {}, loaded: {}, subs: {}, dsubs: {}, q: Promise.resolve(), user: "", online: true };
COLS.forEach(function(c) {
  DB.cols[c] = {};
  DB.ver[c] = {};
  DB.subs[c] = [];
  DB.dsubs[c] = {};
});
function cl(x) {
  return x === void 0 ? void 0 : JSON.parse(JSON.stringify(x));
}
function mkDoc(c, id) {
  var d = DB.cols[c][id];
  return { id, exists: d !== void 0, data: function() {
    return cl(d);
  } };
}
function snapCol(c) {
  return { docs: Object.keys(DB.cols[c]).map(function(id) {
    return mkDoc(c, id);
  }) };
}
function notify(c) {
  DB.subs[c].forEach(function(f) {
    try {
      f(snapCol(c));
    } catch (e) {
      console.error(e);
    }
  });
  Object.keys(DB.dsubs[c]).forEach(function(id) {
    DB.dsubs[c][id].forEach(function(f) {
      try {
        f(mkDoc(c, id));
      } catch (e) {
        console.error(e);
      }
    });
  });
}
function saveCache() {
  try {
    LS.setItem("pk_cache", JSON.stringify({ u: DB.user, cols: DB.cols, ver: DB.ver, revs: DB.revs }));
  } catch (e) {
  }
}
function loadCache() {
  try {
    var j = JSON.parse(LS.getItem("pk_cache") || "null");
    if (j && j.u === DB.user) {
      DB.cols = j.cols;
      DB.ver = j.ver;
      DB.revs = {};
      COLS.forEach(function(c) {
        DB.loaded[c] = true;
        if (!DB.cols[c]) {
          DB.cols[c] = {};
          DB.ver[c] = {};
        }
      });
      return true;
    }
  } catch (e) {
  }
  return false;
}
function applySync(res) {
  var changed = [];
  COLS.forEach(function(c) {
    var r = res.cols && res.cols[c];
    if (!r) {
      DB.loaded[c] = true;
      return;
    }
    var m = {}, v = {};
    (r.docs || []).forEach(function(d) {
      var x = d.data;
      v[d.id] = x.__v || 1;
      delete x.__v;
      m[d.id] = x;
    });
    DB.cols[c] = m;
    DB.ver[c] = v;
    DB.loaded[c] = true;
    changed.push(c);
  });
  DB.revs = res.revs || DB.revs;
  saveCache();
  changed.forEach(notify);
  COLS.forEach(function(c) {
    if (changed.indexOf(c) < 0 && DB.subs[c].length && !DB.notified) {
    }
  });
}
var syncing = false;
function syncNow(force) {
  if (syncing) return Promise.resolve();
  syncing = true;
  return api("sync", { revs: force ? {} : DB.revs }).then(function(r) {
    DB.online = true;
    applySync(r);
    setOnline(true);
  }).catch(function(e) {
    if (e.code === "network") setOnline(false);
  }).then(function() {
    syncing = false;
  });
}
function setOnline(v) {
  DB.online = v;
  var el = document.getElementById("netdot");
  if (el) {
    el.className = v ? "on" : "off";
    el.title = v ? "\u0622\u0646\u0644\u0627\u06CC\u0646" : "\u0622\u0641\u0644\u0627\u06CC\u0646 \u2014 \u0641\u0642\u0637 \u0645\u0634\u0627\u0647\u062F\u0647";
  }
}
function enqueue(fn) {
  var p = DB.q.then(fn);
  DB.q = p.then(function() {
  }, function() {
  });
  return p;
}
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function failWrite(e) {
  if (e.code === "conflict" || e.code === "notfound") syncNow(true);
  else syncNow(true);
  throw e;
}
var DBAPI = {
  collection: function(c) {
    return {
      onSnapshot: function(cb, err) {
        DB.subs[c].push(cb);
        if (DB.loaded[c]) setTimeout(function() {
          cb(snapCol(c));
        }, 0);
        return function() {
          DB.subs[c] = DB.subs[c].filter(function(f) {
            return f !== cb;
          });
        };
      },
      add: function(data) {
        var id = genId();
        return enqueue(function() {
          return api("add", { collection: c, id, data });
        }).then(function(r) {
          DB.cols[c][id] = cl(data);
          DB.ver[c][id] = r.version || 1;
          notify(c);
          saveCache();
          return { id };
        }, failWrite);
      },
      doc: function(id) {
        return {
          id,
          get: function() {
            return Promise.resolve(mkDoc(c, id));
          },
          onSnapshot: function(cb) {
            (DB.dsubs[c][id] = DB.dsubs[c][id] || []).push(cb);
            if (DB.loaded[c]) setTimeout(function() {
              cb(mkDoc(c, id));
            }, 0);
            return function() {
              DB.dsubs[c][id] = (DB.dsubs[c][id] || []).filter(function(f) {
                return f !== cb;
              });
            };
          },
          update: function(patch) {
            return enqueue(function() {
              return api("update", { collection: c, id, patch, baseVersion: DB.ver[c][id] });
            }).then(function(r) {
              var cur = DB.cols[c][id] || {};
              for (var k in patch) cur[k] = cl(patch[k]);
              DB.cols[c][id] = cur;
              DB.ver[c][id] = r.version;
              saveCache();
            }, failWrite);
          },
          set: function(data) {
            return enqueue(function() {
              return api("set", { collection: c, id, data });
            }).then(function(r) {
              DB.cols[c][id] = cl(data);
              DB.ver[c][id] = r.version;
              saveCache();
              notify(c);
            }, failWrite);
          },
          "delete": function() {
            return enqueue(function() {
              return api("delete", { collection: c, id });
            }).then(function() {
              delete DB.cols[c][id];
              delete DB.ver[c][id];
              notify(c);
              saveCache();
            }, failWrite);
          }
        };
      }
    };
  }
};
var DLAPI = {
  save: function(o) {
    return new Promise(function(resolve, reject) {
      try {
        var blob = o.data instanceof Blob ? o.data : new Blob([o.data]);
        if (window.navigator && navigator.msSaveBlob) {
          navigator.msSaveBlob(blob, o.filename);
          resolve();
          return;
        }
        var url = URL.createObjectURL(blob), a = document.createElement("a");
        var canDl = "download" in a && !/iP(hone|ad|od)/.test(navigator.userAgent) || /OS (1[3-9]|[2-9]\d)_/.test(navigator.userAgent);
        if (canDl) {
          a.href = url;
          a.download = o.filename;
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          setTimeout(function() {
            document.body.removeChild(a);
          }, 500);
        } else {
          window.open(url, "_blank");
        }
        setTimeout(function() {
          URL.revokeObjectURL(url);
        }, 6e4);
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  }
};
window.claude = { use: function(n) {
  return Promise.resolve(n === "db" ? DBAPI : n === "downloads" ? DLAPI : null);
} };
function startApp() {
  const STATUS = { new: "\u0648\u06CC\u0632\u06CC\u062A \u0646\u0634\u062F\u0647", called: "\u062A\u0645\u0627\u0633 \u062A\u0644\u0641\u0646\u06CC", proforma: "\u067E\u06CC\u0634\u200C\u0641\u0627\u06A9\u062A\u0648\u0631 \u062F\u0627\u062F\u0647 \u0634\u062F", visited: "\u0648\u06CC\u0632\u06CC\u062A \u0634\u062F", sample: "\u0633\u0645\u067E\u0644 \u062F\u0627\u062F\u0647 \u0634\u062F", waiting: "\u0645\u0646\u062A\u0638\u0631 \u062C\u0648\u0627\u0628", ordered: "\u0633\u0641\u0627\u0631\u0634 \u062F\u0627\u062F", declined: "\u0631\u062F \u06A9\u0631\u062F" };
  const SRC = { bot: "\u0628\u0627\u062A", web: "\u0635\u0641\u062D\u0647 QR", manual: "\u062F\u0633\u062A\u06CC" };
  const RTYPE = { sample: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0633\u0645\u067E\u0644", consult: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0645\u0634\u0627\u0648\u0631\u0647", visit: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u06CC\u0632\u06CC\u062A", sheet: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0641\u0646\u06CC", tech: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0641\u0646\u06CC", other: "\u0633\u0627\u06CC\u0631" };
  const PRODUCTS = ["\u0633\u06AF \u0628\u0627\u0644\u063A \u0646\u0698\u0627\u062F \u06A9\u0648\u0686\u06A9", "\u0633\u06AF \u0628\u0627\u0644\u063A \u0646\u0698\u0627\u062F \u0628\u0632\u0631\u06AF", "\u06AF\u0631\u0628\u0647 \u0628\u0627\u0644\u063A", "\u0633\u0627\u06CC\u0631"];
  const UNITS = ["\u0639\u062F\u062F", "\u0628\u0633\u062A\u0647", "\u0633\u0637\u0644", "\u06A9\u06CC\u0633\u0647", "\u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645"];
  const KIND = { sample: "\u0646\u0645\u0648\u0646\u0647", sale: "\u0641\u0631\u0648\u0634", consign: "\u0627\u0645\u0627\u0646\u06CC", proforma: "\u067E\u06CC\u0634\u200C\u0641\u0627\u06A9\u062A\u0648\u0631", presale: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0648\u0634", trial: "\u0622\u0632\u0645\u0648\u0646 \u062A\u063A\u0630\u06CC\u0647\u200C\u0627\u06CC" };
  const JM = ["\u0641\u0631\u0648\u0631\u062F\u06CC\u0646", "\u0627\u0631\u062F\u06CC\u0628\u0647\u0634\u062A", "\u062E\u0631\u062F\u0627\u062F", "\u062A\u06CC\u0631", "\u0645\u0631\u062F\u0627\u062F", "\u0634\u0647\u0631\u06CC\u0648\u0631", "\u0645\u0647\u0631", "\u0622\u0628\u0627\u0646", "\u0622\u0630\u0631", "\u062F\u06CC", "\u0628\u0647\u0645\u0646", "\u0627\u0633\u0641\u0646\u062F"];
  const state = { dform: {}, fuF: {}, fuOpen: "", tab: "home", cat: "", pq: "", seg: "all", filter: "all", district: "all", q: "", clinics: [], requests: [], loaded: false, open: /* @__PURE__ */ new Set(), sub: /* @__PURE__ */ new Set(), addDel: /* @__PURE__ */ new Set(), mini: /* @__PURE__ */ new Set(), rm: "", grp: { new: false, vis: true }, showForm: null };
  let db = null, dl = null;
  function g2j(gy, gm, gd) {
    const g = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    const gy2 = gm > 2 ? gy + 1 : gy;
    let days = 355666 + 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + g[gm - 1];
    let jy = -1595 + 33 * Math.floor(days / 12053);
    days %= 12053;
    jy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) {
      jy += Math.floor((days - 1) / 365);
      days = (days - 1) % 365;
    }
    const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
    const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
    return [jy, jm, jd];
  }
  function j2g(jy, jm, jd) {
    jy += 1595;
    let days = -355668 + 365 * jy + Math.floor(jy / 33) * 8 + Math.floor((jy % 33 + 3) / 4) + jd + (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
    let gy = 400 * Math.floor(days / 146097);
    days %= 146097;
    if (days > 36524) {
      gy += 100 * Math.floor(--days / 36524);
      days %= 36524;
      if (days >= 365) days++;
    }
    gy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) {
      gy += Math.floor((days - 1) / 365);
      days = (days - 1) % 365;
    }
    let gd = days + 1;
    const sal = [0, 31, gy % 4 == 0 && gy % 100 != 0 || gy % 400 == 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let gm;
    for (gm = 0; gm < 13 && gd > sal[gm]; gm++) gd -= sal[gm];
    return [gy, gm, gd];
  }
  const P2 = (n) => String(n).padStart(2, "0");
  const toISO = (y, m, d) => y + "-" + P2(m) + "-" + P2(d);
  const today = () => {
    const d = /* @__PURE__ */ new Date();
    return toISO(d.getFullYear(), d.getMonth() + 1, d.getDate());
  };
  const faNum = (n) => String(n).replace(/\d/g, (d) => "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9"[d]);
  const fa = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    const [jy, jm, jd] = g2j(y, m, d);
    return faNum(jd) + " " + JM[jm - 1] + " " + faNum(jy);
  };
  const addDays = (n) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + n);
    return toISO(d.getFullYear(), d.getMonth() + 1, d.getDate());
  };
  function jpick(save2, iso) {
    let jy = "", jm = "", jd = "";
    const cur = g2j(...today().split("-").map(Number))[0];
    if (iso) {
      const [y, m, d] = iso.split("-").map(Number);
      [jy, jm, jd] = g2j(y, m, d);
    }
    const ys = [cur - 1, cur, cur + 1, cur + 2];
    if (jy && !ys.includes(jy)) ys.push(jy);
    return `<div class="jp" data-save="${save2}"><select data-jp aria-label="\u0631\u0648\u0632" class="${jd ? "filled" : ""}"><option value="">\u0631\u0648\u0632</option>${Array.from({ length: 31 }, (_, i) => i + 1).map((d) => `<option value="${d}"${d === jd ? " selected" : ""}>${faNum(d)}</option>`).join("")}</select>
  <select data-jp aria-label="\u0645\u0627\u0647" class="${jm ? "filled" : ""}"><option value="">\u0645\u0627\u0647</option>${JM.map((n, i) => `<option value="${i + 1}"${i + 1 === jm ? " selected" : ""}>${n}</option>`).join("")}</select>
  <select data-jp aria-label="\u0633\u0627\u0644" class="${jy ? "filled" : ""}"><option value="">\u0633\u0627\u0644</option>${ys.sort().map((y) => `<option value="${y}"${y === jy ? " selected" : ""}>${faNum(y)}</option>`).join("")}</select></div>`;
  }
  function readJ(g) {
    const v = [...g.querySelectorAll("select")].map((s) => s.value);
    if (v.every((x) => !x)) return "";
    if (v.some((x) => !x)) return null;
    let [d, m, y] = v.map(Number);
    for (let k = 0; k < 4; k++) {
      const [a, b, c] = j2g(y, m, d);
      const r = g2j(a, b, c);
      if (r[0] === y && r[1] === m && r[2] === d) return toISO(a, b, c);
      d--;
    }
    return null;
  }
  const esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function toast(t) {
    const el = document.getElementById("toast");
    el.textContent = t;
    el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.hidden = true, 2600);
  }
  function distNum(s) {
    const m = String(s || "").match(/[۱-۴1-4]/);
    if (!m) return "?";
    const i = "\u06F1\u06F2\u06F3\u06F4".indexOf(m[0]);
    return i >= 0 ? String(i + 1) : m[0];
  }
  const visited = (c) => !["new", "called"].includes(c.status || "new");
  const isDue = (c) => c.followUp && c.followUp <= today() && c.status !== "ordered" && c.status !== "declined";
  const dels = (c) => Array.isArray(c.deliveries) ? c.deliveries : [];
  const fmt = (n) => faNum(String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u066C"));
  const addTo = (iso, n) => {
    const [y, m, d] = iso.split("-").map(Number);
    const x = new Date(y, m - 1, d + n);
    return toISO(x.getFullYear(), x.getMonth() + 1, x.getDate());
  };
  const daysBetween = (a, b) => Math.round((/* @__PURE__ */ new Date(b + "T00:00:00") - /* @__PURE__ */ new Date(a + "T00:00:00")) / 864e5);
  const isMoney = (d) => d.kind === "sale" || d.kind === "consign" && d.settled;
  const amt = (d) => isMoney(d) ? Number(d.amount || 0) : 0;
  const paid = (d) => (d.payments || []).reduce((s, p) => s + Number(p.amount || 0), 0);
  const rem = (d) => Math.max(0, amt(d) - paid(d));
  const chkDue = (d) => {
    if (d.closed) return "";
    if (d.next) return d.next;
    if (d.kind === "consign" && !d.settled) {
      const ck = d.checks || [];
      const last = ck.length ? ck[ck.length - 1].date : d.date;
      return addTo(last, Number(d.every) || 7);
    }
    const n = (d.checks || []).length;
    return n === 0 ? addTo(d.date, 7) : n === 1 ? addTo(d.date, 30) : null;
  };
  const updD = (c, did, fn) => dels(c).map((x) => x.id === did ? fn(x) : x);
  function moneyTasks() {
    const t = today(), w = addTo(t, 7), o = { over: [], soon: [], cons: [], chk: [] };
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      if (isMoney(d) && amt(d) && rem(d) > 0 && d.due) {
        if (d.due < t) o.over.push({ c, d });
        else if (d.due <= w) o.soon.push({ c, d });
      }
      if (d.kind === "consign" && !d.settled && d.due && d.due <= w) o.cons.push({ c, d });
      const cd = chkDue(d);
      if (cd && cd <= addTo(t, 2) && !(d.kind === "consign" && !d.settled) && !o.chk.some((x) => x.c.id === c.id && gKey(x.d) === gKey(d))) o.chk.push({ c, d, cd });
    }));
    o.over.sort((a, b) => a.d.due.localeCompare(b.d.due));
    o.soon.sort((a, b) => a.d.due.localeCompare(b.d.due));
    o.cons.sort((a, b) => a.d.due.localeCompare(b.d.due));
    o.chk.sort((a, b) => a.cd.localeCompare(b.cd));
    return o;
  }
  const dLabel = (d) => `${KIND[d.kind] || ""} ${d.product}: ${faNum(d.qty)} ${d.unit}`;
  function dSummary(c) {
    const m = {};
    dels(c).forEach((d) => {
      const k = d.kind + "|" + d.product + "|" + d.unit;
      m[k] = (m[k] || 0) + Number(d.qty || 0);
    });
    return Object.entries(m).map(([k, q]) => {
      const [kind, p, u] = k.split("|");
      return `${KIND[kind]} ${p} ${faNum(q)} ${u}`;
    });
  }
  function viewHome() {
    const all = state.clinics, vis = all.filter(visited).length, pct = all.length ? Math.round(vis / all.length * 100) : 0;
    const due = all.filter(isDue).length, openReq = state.requests.filter((r) => !r.handled).length;
    const nd = all.reduce((n, c2) => n + dels(c2).length, 0), ord = all.filter((c2) => c2.status === "ordered").length, wait = all.filter((c2) => c2.status === "waiting").length, fresh = all.length - vis;
    const mt = moneyTasks(), mtn = mt.over.length + mt.cons.filter((x) => x.d.due <= today()).length + mt.chk.filter((x) => x.cd <= today()).length;
    const CATS = {
      follow: { t: "\u067E\u06CC\u06AF\u06CC\u0631\u06CC", s: "\u067E\u06CC\u06AF\u06CC\u0631\u06CC", sub: due + mtn ? `${faNum(due + mtn)} \u06A9\u0627\u0631 \u0628\u0631\u0627\u06CC \u0627\u0645\u0631\u0648\u0632` : "\u0648\u06CC\u0632\u06CC\u062A \u0648 \u067E\u06CC\u06AF\u06CC\u0631\u06CC", acts: [
        { l: "\u06A9\u0627\u0631\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632", d: "\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u06A9\u0644\u06CC\u0646\u06CC\u06A9\u060C \u067E\u0648\u0644\u060C \u0627\u0645\u0627\u0646\u06CC \u0648 \u0633\u0631\u06A9\u0634\u06CC", go: "today", n: due + mtn }
      ] },
      sale: { t: "\u062B\u0628\u062A", s: "\u062B\u0628\u062A", sub: `${faNum(nd)} \u062A\u062D\u0648\u06CC\u0644 \u062B\u0628\u062A\u200C\u0634\u062F\u0647`, acts: [
        { l: "\u062B\u0628\u062A \u062A\u062D\u0648\u06CC\u0644 \u0648 \u067E\u06CC\u06AF\u06CC\u0631\u06CC", d: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0631\u06A9\u0632\u060C \u0633\u067E\u0633 \u062A\u062D\u0648\u06CC\u0644\u060C \u067E\u0631\u062F\u0627\u062E\u062A\u060C \u0633\u0631\u06A9\u0634\u06CC \u0648 \u062A\u0627\u0631\u06CC\u062E\u200C\u0647\u0627", go: "order" },
        { l: "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0648 \u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644", d: "\u0633\u0627\u062E\u062A \u0641\u0627\u06A9\u062A\u0648\u0631 \u0631\u0633\u0645\u06CC \u06CC\u0627 \u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644 \u0648 PDF", go: "inv" },
        { l: "\u067E\u0648\u0644 \u0648 \u0633\u0631\u06A9\u0634\u06CC", d: "\u0633\u0631\u0631\u0633\u06CC\u062F \u067E\u0648\u0644\u060C \u0627\u0645\u0627\u0646\u06CC\u200C\u0647\u0627 \u0648 \u0633\u0631\u06A9\u0634\u06CC \u0627\u0632 \u0645\u062D\u0635\u0648\u0644", go: "money", n: mtn }
      ] },
      clin: { t: "\u0645\u0631\u0627\u06A9\u0632", sub: `${faNum(all.length)} \u0645\u0631\u06A9\u0632`, acts: [
        { l: "\u0645\u0631\u0627\u06A9\u0632 \u062B\u0628\u062A\u200C\u0634\u062F\u0647", d: "\u0647\u0645\u0647\u060C \u0648\u06CC\u0632\u06CC\u062A\u200C\u0634\u062F\u0647 \u0648 \u0648\u06CC\u0632\u06CC\u062A\u200C\u0646\u0634\u062F\u0647", go: "clinics" },
        { l: "\u062B\u0628\u062A \u0645\u0631\u06A9\u0632 \u062C\u062F\u06CC\u062F", d: "\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0644\u06CC\u0646\u06CC\u06A9 \u06CC\u0627 \u0628\u06CC\u0645\u0627\u0631\u0633\u062A\u0627\u0646", go: "clinics|all|all|clinic" }
      ] },
      req: { t: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627", sub: openReq ? `${faNum(openReq)} \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0628\u0627\u0632` : "\u0633\u0645\u067E\u0644 \u0648 \u0648\u06CC\u0632\u06CC\u062A", acts: [
        { l: "\u0635\u0646\u062F\u0648\u0642 \u062F\u0631\u062E\u0648\u0627\u0633\u062A", d: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0633\u0645\u067E\u0644\u060C \u0648\u06CC\u0632\u06CC\u062A \u0648 \u0628\u0631\u06AF\u0647", go: "requests", n: openReq },
        { l: "+ \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A", d: "\u062B\u0628\u062A \u062F\u0633\u062A\u06CC \u062A\u0644\u0641\u0646\u06CC \u06CC\u0627 \u062D\u0636\u0648\u0631\u06CC", go: "requests|all|all|req" }
      ] }
    };
    const top = `<div class="progress"><div class="ptext"><span><b>${faNum(vis)}</b> \u0648\u06CC\u0632\u06CC\u062A\u200C\u0634\u062F\u0647 \u0627\u0632 ${faNum(all.length)} \u0645\u0631\u06A9\u0632</span><span>${faNum(pct)}\u066A</span></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
    const kp = `<div class="kpis"><div class="kpi"><b>${faNum(fresh)}</b><span>\u0648\u06CC\u0632\u06CC\u062A\u200C\u0646\u0634\u062F\u0647</span></div><div class="kpi"><b>${faNum(nd)}</b><span>\u062A\u062D\u0648\u06CC\u0644</span></div><div class="kpi"><b>${faNum(ord)}</b><span>\u0633\u0641\u0627\u0631\u0634</span></div></div>`;
    let h = "";
    const c = CATS[state.cat];
    if (!state.loaded) h += '<div class="hint">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>';
    else if (!c) h += "";
    else h += `<div class="panel"><button class="btn small" data-act="catBack" style="justify-self:start">\u2039 \u0628\u0631\u06AF\u0634\u062A</button><h2>${c.t} <small style="font-weight:400;color:var(--muted);font-size:12px;margin-inline-start:6px">${c.sub}</small></h2>${c.acts.map((a) => `<button class="actbtn" ${a.go ? `data-go="${a.go}"` : `data-act="${a.act}"`}><span>${a.l}<small>${a.d}</small></span>${a.n ? `<span class="bdg${a.soft ? " soft" : ""}">${faNum(a.n)}</span>` : ""}</button>`).join("")}</div>`;
    if (state.loaded && !state.cat) h += homeExtras();
    return h;
  }
  const QUOTES = ["\u0647\u0631 \u0648\u06CC\u0632\u06CC\u062A \u06CC\u06A9 \u0642\u062F\u0645 \u0627\u0633\u062A\u061B \u0627\u0645\u0631\u0648\u0632 \u06CC\u06A9 \u0642\u062F\u0645 \u062F\u06CC\u06AF\u0631 \u0628\u0631\u062F\u0627\u0631.", "\u0628\u0631\u0646\u062F \u062E\u0648\u0628 \u0631\u0627 \u0627\u0639\u062A\u0645\u0627\u062F \u0645\u06CC\u200C\u0633\u0627\u0632\u062F\u060C \u0648 \u0627\u0639\u062A\u0645\u0627\u062F \u0631\u0627 \u062F\u06CC\u062F\u0627\u0631\u0647\u0627\u06CC \u067E\u0634\u062A\u200C\u0633\u0631\u0647\u0645.", "\u0633\u0645\u067E\u0644\u06CC \u06A9\u0647 \u0627\u0645\u0631\u0648\u0632 \u0645\u06CC\u200C\u062F\u0647\u06CC\u060C \u0633\u0641\u0627\u0631\u0634 \u0641\u0631\u062F\u0627 \u0627\u0633\u062A.", "\u06CC\u06A9 \xAB\u0646\u0647\xBB \u0627\u0645\u0631\u0648\u0632\u060C \u06CC\u06A9 \xAB\u0628\u0644\u0647\xBB \u062F\u0631 \u0648\u06CC\u0632\u06CC\u062A \u0628\u0639\u062F\u06CC \u0627\u0633\u062A.", "\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0645\u062F\u0627\u0648\u0645\u060C \u0641\u0631\u0648\u0634 \u0631\u0627 \u0627\u0632 \u0634\u0627\u0646\u0633 \u0628\u06CC\u0631\u0648\u0646 \u0645\u06CC\u200C\u0622\u0648\u0631\u062F.", "\u06A9\u06CC\u0641\u06CC\u062A \u0631\u0627 \u0628\u0647 \u062F\u0627\u0645\u067E\u0632\u0634\u06A9 \u0646\u0634\u0627\u0646 \u0628\u062F\u0647\u060C \u0628\u0642\u06CC\u0647\u200C\u06CC \u0631\u0627\u0647 \u0631\u0627 \u062E\u0648\u062F\u0634 \u0645\u06CC\u200C\u0631\u0648\u062F.", "\u06A9\u0648\u0686\u06A9 \u0634\u0631\u0648\u0639 \u06A9\u0646\u060C \u067E\u06CC\u0648\u0633\u062A\u0647 \u0627\u062F\u0627\u0645\u0647 \u0628\u062F\u0647\u061B \u0646\u0627\u0631\u0646\u06CC\u0627 \u062C\u0627 \u0645\u06CC\u200C\u0627\u0641\u062A\u062F.", "\u0647\u0631 \u06A9\u0644\u06CC\u0646\u06CC\u06A9\u06CC \u06A9\u0647 \u0648\u06CC\u0632\u06CC\u062A \u0645\u06CC\u200C\u0634\u0648\u062F\u060C \u06CC\u06A9 \u0645\u0633\u06CC\u0631 \u062A\u0627\u0632\u0647 \u0628\u0631\u0627\u06CC \u0646\u0627\u0631\u0646\u06CC\u0627 \u0628\u0627\u0632 \u0645\u06CC\u200C\u06A9\u0646\u062F."];
  function salesCard() {
    let cash = 0, term = 0, cons = 0, pend = 0, pm = { cash: 0, check: 0, card: 0, unk: 0 }, recv = 0;
    const by = { cash: {}, term: {}, cons: {}, pend: {}, pcash: {}, pcheck: {}, pcard: {}, punk: {}, left: {} }, add = (k, c, v) => {
      if (v) by[k][c.id] = (by[k][c.id] || 0) + v;
    }, tt = {};
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      if (d.kind === "sale") {
        const a = Number(d.amount || 0);
        tt[c.id] = (tt[c.id] || 0) + a;
        if (d.pay === "check") {
          term += a;
          add("term", c, a);
        } else if (d.pay === "cash" || !d.due || d.due <= d.date) {
          cash += a;
          add("cash", c, a);
        } else {
          term += a;
          add("term", c, a);
        }
      } else if (d.kind === "consign") {
        if (d.settled) {
          const a = Number(d.amount || 0);
          cons += a;
          add("cons", c, a);
          tt[c.id] = (tt[c.id] || 0) + a;
        } else {
          const a = Number(d.plannedAmount || 0);
          pend += a;
          add("pend", c, a);
        }
      }
      (d.payments || []).forEach((p) => {
        const v = Number(p.amount || 0);
        recv += v;
        const m = p.method && pm[p.method] !== void 0 ? p.method : "unk";
        pm[m] += v;
        add("p" + m, c, v);
        tt[c.id] = (tt[c.id] || 0) - v;
      });
    }));
    Object.keys(tt).forEach((id) => {
      if (tt[id] > 0) by.left[id] = tt[id];
    });
    const tot = cash + term + cons, left = Math.max(0, tot - recv), so = state.sumOpen;
    const cell = (l, v, k) => `<button class="scell${so === k ? " on" : ""}" data-act="sumOpen" data-k="${k}" aria-expanded="${so === k}"><span>${l}</span><b>${fmt(v)}</b></button>`;
    const list = (ks) => {
      if (!ks.includes(so)) return "";
      const m = by[so], ids = Object.keys(m).sort((a, b) => m[b] - m[a]);
      return `<div class="slist">${ids.length ? ids.map((id) => {
        const c = getC(id);
        return `<div class="srow"><span>${esc(c ? c.name : "")}</span><b>${fmt(m[id])} \u062A\u0648\u0645\u0627\u0646</b></div>`;
      }).join("") : '<div class="empty" style="padding:8px">\u0645\u0648\u0631\u062F\u06CC \u0646\u06CC\u0633\u062A.</div>'}</div>`;
    };
    const g1 = ["cash", "term", "cons", "pend"], g2 = ["pcash", "pcheck", "pcard", "punk"], g3 = ["left", "pend"];
    return `<div class="xcard"><h2>\u0645\u062C\u0645\u0648\u0639 \u0641\u0631\u0648\u0634</h2><div class="sumbig">${fmt(tot)} <small style="font-size:13px;font-weight:400;color:var(--muted)">\u062A\u0648\u0645\u0627\u0646</small></div>
  <div class="sumgrid">${cell("\u0641\u0631\u0648\u0634 \u0646\u0642\u062F\u06CC", cash, "cash")}${cell("\u0641\u0631\u0648\u0634 \u0686\u06A9\u06CC", term, "term")}${cell("\u0627\u0645\u0627\u0646\u06CC \u062A\u0633\u0648\u06CC\u0647\u200C\u0634\u062F\u0647", cons, "cons")}${cell("\u0627\u0645\u0627\u0646\u06CC \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0633\u0648\u06CC\u0647", pend, "pend")}</div>${list(g1)}
  <h3 class="xh" style="margin-top:10px">\u062F\u0631\u06CC\u0627\u0641\u062A\u06CC: ${fmt(recv)} \u062A\u0648\u0645\u0627\u0646</h3>
  <div class="sumgrid">${cell("\u0646\u0642\u062F", pm.cash, "pcash")}${cell("\u0686\u06A9", pm.check, "pcheck")}${cell("\u06A9\u0627\u0631\u062A \u06CC\u0627 \u062D\u0648\u0627\u0644\u0647", pm.card, "pcard")}${cell("\u0628\u062F\u0648\u0646 \u0631\u0648\u0634 \u062B\u0628\u062A\u200C\u0634\u062F\u0647", pm.unk, "punk")}</div>${list(g2)}
  <div class="sumgrid">${cell("\u0645\u0627\u0646\u062F\u0647\u200C\u06CC \u0637\u0644\u0628", left, "left")}${cell("\u062C\u0645\u0639 \u0627\u0645\u0627\u0646\u06CC \u062F\u0631 \u062F\u0633\u062A \u0645\u0631\u0627\u06A9\u0632", pend, "pend")}</div>${list(["left"])}</div>`;
  }
  function homeExtras() {
    const all = state.clinics, t = today();
    const ix = Math.floor(Date.now() / 864e5) % QUOTES.length;
    let h = `<div class="xcard quote"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.1 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#f59a2b"/></svg><p>${QUOTES[ix]}</p></div>`;
    const nowJ = g2j(...today().split("-").map(Number)), M = state.trM || (state.trM = { jy: nowJ[0], jm: nowJ[1] });
    const nd = (() => {
      if (M.jm <= 6) return 31;
      if (M.jm < 12) return 30;
      const g = j2g(M.jy, 12, 30);
      return g2j(g[0], g[1], g[2])[1] === 12 ? 30 : 29;
    })();
    const dISO = (i) => toISO(...j2g(M.jy, M.jm, i)), t0 = today(), isCur = M.jy === nowJ[0] && M.jm === nowJ[1], lastD = isCur ? nowJ[2] : nd;
    const iso = [];
    for (let i = 1; i <= nd; i++) iso.push(dISO(i));
    const vv = iso.map(() => 0), sv = iso.map(() => 0);
    all.forEach((c) => {
      if (visited(c) && c.lastVisit) {
        const k = iso.indexOf(c.lastVisit);
        if (k >= 0) vv[k]++;
      }
      dels(c).forEach((d) => {
        const a = d.kind === "sale" || d.kind === "consign" && d.settled ? Number(d.amount || 0) : 0;
        if (a) {
          const k = iso.indexOf(d.date);
          if (k >= 0) sv[k] += a;
        }
      });
    });
    const cum = (a) => {
      let r = 0;
      return a.map((v, i) => i < lastD ? r += v : null);
    };
    const cv = cum(vv), cs = cum(sv);
    const chart = (id, title, ser, money) => {
      const W = 300, H = 140, L = 8, R = 36, T = 14, B = 22, iw = W - L - R, ih = H - T - B, top = Math.max(0, ...ser.filter((x) => x !== null));
      let step, ymax;
      if (money) {
        const raw = Math.max(top, 1e6) / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
        step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
        ymax = Math.ceil(Math.max(top, 1) / step) * step;
        if (ymax === top) ymax += step;
      } else {
        step = top <= 4 ? 1 : top <= 10 ? 2 : top <= 20 ? 5 : 10;
        ymax = Math.max(4, Math.ceil(top / step) * step + (top % step === 0 ? step : 0));
      }
      const X = (i) => W - R - i * iw / (nd - 1), Y = (v) => T + ih - v / ymax * ih, pts = [];
      ser.forEach((v, i) => {
        if (v !== null) pts.push([+X(i).toFixed(1), +Y(v).toFixed(1)]);
      });
      let d = `M${pts[0][0]},${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        d += ` L${x1},${y0} L${x1},${y1}`;
      }
      const e = pts[pts.length - 1], area = d + ` L${e[0]},${T + ih} L${pts[0][0]},${T + ih} Z`, ticks = [];
      for (let v = 0; v <= ymax + 1e-9; v += step) ticks.push(v);
      const tl = (v) => money ? v ? faNum(+(v / 1e6).toFixed(1)) + "\u0645" : "\u06F0" : faNum(v);
      const tot = ser[Math.max(0, lastD - 1)] || 0, big = money ? fmt(tot) + ' <small style="font-size:12px;font-weight:400;color:var(--muted)">\u062A\u0648\u0645\u0627\u0646</small>' : faNum(tot);
      return `<div class="xcard"><h2>${title}</h2><div class="big"><b>${big}</b><span>${money ? "\u0641\u0631\u0648\u0634 \u0627\u06CC\u0646 \u0645\u0627\u0647" : "\u0645\u0631\u06A9\u0632 \u0648\u06CC\u0632\u06CC\u062A\u200C\u0634\u062F\u0647 \u062F\u0631 \u0627\u06CC\u0646 \u0645\u0627\u0647"}</span></div><svg class="ln" viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"><defs><linearGradient id="${id}A" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59a2b" stop-opacity=".45"/><stop offset="1" stop-color="#f59a2b" stop-opacity="0"/></linearGradient></defs>${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e8dfd2" stroke-width="1" ${v ? 'stroke-dasharray="3 4"' : ""}/><text x="${W - R + 6}" y="${Y(v) + 3}">${tl(v)}</text>`).join("")}<path d="${area}" fill="url(#${id}A)"/><path d="${d}" fill="none" stroke="#e8590c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="9" fill="#e8590c" opacity=".18"/><circle cx="${e[0]}" cy="${e[1]}" r="5" fill="#e8590c" stroke="#fff" stroke-width="2"/>${[1, Math.ceil(nd / 2), nd].map((i) => `<text class="xl" x="${X(i - 1)}" y="${H - 6}" text-anchor="middle">${faNum(i)}</text>`).join("")}</svg></div>`;
    };
    h += `<div class="trnav"><button class="btn small" data-act="trNav" data-n="1" aria-label="\u0645\u0627\u0647 \u0628\u0639\u062F">\u2039</button><b>${JM[M.jm - 1]} ${faNum(M.jy)}</b><button class="btn small" data-act="trNav" data-n="-1" aria-label="\u0645\u0627\u0647 \u0642\u0628\u0644">\u203A</button></div>`;
    h += chart("cv", "\u0631\u0648\u0646\u062F \u0648\u06CC\u0632\u06CC\u062A\u200C\u0647\u0627", cv, false) + chart("cs", "\u0631\u0648\u0646\u062F \u0641\u0631\u0648\u0634", cs, true);
    h += salesCard();
    return h;
  }
  const ORD_TYPES = [["consign", "\u0627\u0645\u0627\u0646\u06CC"], ["cash", "\u0641\u0631\u0648\u0634 \u0646\u0642\u062F\u06CC"], ["check", "\u0641\u0631\u0648\u0634 \u0686\u06A9\u06CC"], ["presale", "\u067E\u06CC\u0634\u200C\u0641\u0631\u0648\u0634"], ["proforma", "\u067E\u06CC\u0634\u200C\u0641\u0627\u06A9\u062A\u0648\u0631"], ["sample", "\u0646\u0645\u0648\u0646\u0647"]];
  const isPF = (k) => k === "proforma" || k === "presale";
  function curType(G) {
    const d = G.d0;
    return d.kind === "sale" ? d.pay === "check" ? "check" : "cash" : d.kind === "proforma" && d.pre ? "presale" : d.kind;
  }
  function kindLabel(G) {
    const k = G.d0.kind;
    return k === "sale" ? G.d0.pay === "check" ? "\u0641\u0631\u0648\u0634 \u0686\u06A9\u06CC" : "\u0641\u0631\u0648\u0634 \u0646\u0642\u062F\u06CC" : k === "proforma" && G.d0.pre ? "\u067E\u06CC\u0634\u200C\u0641\u0631\u0648\u0634" : KIND[k] || "";
  }
  function kindPill(G) {
    const k = G.d0.kind;
    return k === "consign" ? "s-waiting" : k === "sale" ? "s-ordered" : isPF(k) ? "s-proforma" : "s-sample";
  }
  function allOrders() {
    const o = [];
    state.clinics.forEach((c) => groupsOf(c).forEach((G) => o.push({ c, G })));
    return o.sort((a, b) => String(b.G.d0.date).localeCompare(String(a.G.d0.date)));
  }
  const newOrd = () => ({ open: false, cid: "", type: "consign", lines: [0, 1, 2, 3].map(() => ({ ti: 0, pi: 1, qty: "", price: null })), days: 0, off: 0, other: false });
  const ordRowPrice = (l) => l.price !== null && l.price !== void 0 && l.price !== "" ? Number(l.price) : dlPrice(l.ti, l.pi);
  const ORD_PROD = [[0, 1, "\u06AF\u0631\u0628\u0647 \xB7 \u0633\u0637\u0644 \u06F2 \u06A9\u06CC\u0644\u0648\u06CC\u06CC"], [0, 2, "\u06AF\u0631\u0628\u0647 \xB7 \u06A9\u06CC\u0633\u0647 \u06F1\u06F0 \u06A9\u06CC\u0644\u0648\u06CC\u06CC"], [2, 0, "\u0633\u06AF \u06A9\u0648\u0686\u06A9 \xB7 \u0633\u0637\u0644 \u06F3 \u06A9\u06CC\u0644\u0648\u06CC\u06CC"], [3, 0, "\u0633\u06AF \u0628\u0632\u0631\u06AF \xB7 \u0633\u0637\u0644 \u06F3 \u06A9\u06CC\u0644\u0648\u06CC\u06CC"]];
  const SH = ["\u06AF\u0631\u0628\u0647 \u0628\u0627\u0644\u063A", "\u06AF\u0631\u0628\u0647 \u06A9\u06CC\u062A\u0646", "\u0633\u06AF \u06A9\u0648\u0686\u06A9", "\u0633\u06AF \u0628\u0632\u0631\u06AF"];
  function ordPacks(ti) {
    const c = DT[ti][0].startsWith("cat");
    return DP.map((p, i) => i).filter((i) => c ? DP[i].k !== "b3" : DP[i].k !== "b2");
  }
  function ordTotals() {
    const o = state.ord;
    let q = 0, kg = 0, a = 0;
    o.lines.forEach((l) => {
      const n = Number(l.qty) || 0;
      q += n;
      kg += n * DP[l.pi].kg;
      a += n * ordRowPrice(l);
    });
    return { q, kg, a };
  }
  function ordTotHtml() {
    const o = state.ord, t = ordTotals();
    return `<span>${faNum(t.q)} \u0639\u062F\u062F \xB7 ${kgTxt(t.kg)} \u06A9\u06CC\u0644\u0648</span>${o.type !== "sample" ? `<b>${fmt(t.a)} \u062A\u0648\u0645\u0627\u0646</b>` : ""}`;
  }
  function ordForm() {
    const o = state.ord, cs = state.clinics.slice().sort((a, b) => (a.order || 0) - (b.order || 0)), priced = o.type !== "sample";
    const opts = ORD_PROD.map(([ti, pi, t]) => [ti, pi, t]);
    const rows = o.lines.map((l, i) => {
      const n = Number(l.qty) || 0;
      return `<div class="irow${i % 2 ? " alt" : ""}"><span class="irn">${faNum(i + 1)}</span><select data-or="tp" data-i="${i}" aria-label="\u06A9\u0627\u0644\u0627">${opts.map(([ti, pi, t]) => `<option value="${ti}:${pi}"${l.ti === ti && l.pi === pi ? " selected" : ""}>${t}</option>`).join("")}</select><input data-or="qty" data-i="${i}" type="number" min="0" inputmode="numeric" placeholder="\u062A\u0639\u062F\u0627\u062F" value="${esc(l.qty)}" aria-label="\u062A\u0639\u062F\u0627\u062F">${o.lines.length > 1 ? `<button class="ix" data-act="ordDel" data-i="${i}" aria-label="\u062D\u0630\u0641 \u0631\u062F\u06CC\u0641">\u2715</button>` : "<span></span>"}</div>`;
    }).join("");
    const dayOpts = o.type === "consign" ? [[0, "\u0628\u0639\u062F \u0627\u0632 \u0641\u0631\u0648\u0634"], [30, "\u06F3\u06F0 \u0631\u0648\u0632"], [60, "\u06F6\u06F0 \u0631\u0648\u0632"]] : o.type === "check" ? [[30, "\u06F3\u06F0 \u0631\u0648\u0632\u0647"], [60, "\u06F6\u06F0 \u0631\u0648\u0632\u0647"], [0, "\u0628\u062F\u0648\u0646 \u0645\u0648\u0639\u062F"]] : null;
    return `<div class="ordform"><div class="ofh"><b>\u0633\u0641\u0627\u0631\u0634 \u062C\u062F\u06CC\u062F</b><button class="btn small" data-act="ordClose">\u0628\u0633\u062A\u0646</button></div>
  <div class="ofgrid"><label>\u0645\u0631\u06A9\u0632<select data-or="cid"><option value="">\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0631\u06A9\u0632 \u0627\u0632 \u0644\u06CC\u0633\u062A\u2026</option>${cs.map((c) => `<option value="${esc(c.id)}"${o.cid === c.id ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
  <label>\u0646\u0648\u0639 \u0633\u0641\u0627\u0631\u0634<select data-or="type">${ORD_TYPES.map(([k, l]) => `<option value="${k}"${o.type === k ? " selected" : ""}>${l}</option>`).join("")}</select></label></div>
  <div class="itab"><div class="invh"><span>\u06A9\u0627\u0644\u0627</span><span>\u062A\u0639\u062F\u0627\u062F</span></div>${rows}<button class="addrow" data-act="ordAdd">+ \u0631\u062F\u06CC\u0641 \u062C\u062F\u06CC\u062F</button><div class="invt" id="ordtot">${ordTotHtml()}</div></div>
  ${dayOpts ? `<div class="fld"><div class="lh"><span>${o.type === "consign" ? "\u062A\u0633\u0648\u06CC\u0647" : "\u0645\u0647\u0644\u062A \u0686\u06A9"}</span></div><div class="chips">${dayOpts.map(([n, l]) => `<button type="button" class="chip2" data-act="ordDays" data-n="${n}" aria-pressed="${o.days === n}">${l}</button>`).join("")}</div></div>` : ""}
  <div class="fld"><div class="lh"><span>\u062A\u0627\u0631\u06CC\u062E</span></div><div class="chips">${[[0, "\u0627\u0645\u0631\u0648\u0632"], [-1, "\u062F\u06CC\u0631\u0648\u0632"], [-2, "\u06F2 \u0631\u0648\u0632 \u067E\u06CC\u0634"]].map(([n, l]) => `<button type="button" class="chip2" data-act="ordOff" data-n="${n}" aria-pressed="${!o.other && o.off === n}">${l}</button>`).join("")}<button type="button" class="chip2" data-act="ordOther" aria-pressed="${o.other}">\u062A\u0627\u0631\u06CC\u062E \u062F\u06CC\u06AF\u0631</button></div>${o.other ? `<div class="jw3">${jpick("", today())}</div>` : ""}</div>
  <button class="btn primary ordsave" data-act="ordSave">\u062B\u0628\u062A \u0633\u0641\u0627\u0631\u0634</button></div>`;
  }
  function viewOrder() {
    if (!state.loaded) return '<div class="empty">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>';
    if (!state.ord) state.ord = newOrd();
    const o = state.ord, list = allOrders();
    let h = o.open ? ordForm() : `<div class="ctr"><button class="btn primary newc" data-act="ordNew">+ \u0633\u0641\u0627\u0631\u0634 \u062C\u062F\u06CC\u062F</button></div>`;
    h += `<h2 class="pg">\u0647\u0645\u0647\u200C\u06CC \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627 <span class="n">${faNum(list.length)}</span></h2>`;
    h += list.length ? `<div class="olist">${list.map(({ c, G }) => {
      const key = c.id + "|" + G.k, op = state.ordOpen === key, S = gStats(G);
      return `<div class="orow${op ? " open" : ""}"><button class="obtn" data-act="ordOpen" data-key="${esc(key)}" aria-expanded="${op}"><span class="on">${esc(c.name)}</span><span class="om"><span class="pill ${kindPill(G)}">${kindLabel(G)}</span><small>${fa(G.d0.date)}</small></span></button>${op ? `<div class="odet" data-id="${esc(c.id)}"><label class="otl">\u0646\u0648\u0639 \u0633\u0641\u0627\u0631\u0634<select data-ot="1" data-cid="${esc(c.id)}" data-gk="${esc(G.k)}">${ORD_TYPES.map(([k, l]) => `<option value="${k}"${curType(G) === k ? " selected" : ""}>${l}</option>`).join("")}</select></label>${delGroup(c, G)}</div>` : ""}</div>`;
    }).join("")}</div>` : '<div class="empty">\u0647\u0646\u0648\u0632 \u0633\u0641\u0627\u0631\u0634\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>';
    return h;
  }
  function viewClinics() {
    if (!state.loaded) return '<div class="empty">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>';
    const all = state.clinics.slice().sort((a, b) => (a.order || 0) - (b.order || 0)), vis = all.filter(visited).length;
    let list = state.seg === "vis" ? all.filter(visited) : state.seg === "new" ? all.filter((c) => !visited(c)) : all;
    const q = (state.q || "").trim();
    if (q) list = list.filter((c) => ((c.name || "") + " " + (c.manager || "") + " " + (c.phone || "")).includes(q));
    const row = (c) => {
      const op = state.cOpen === c.id;
      return `<div class="nrow${op ? " open" : ""}"><button class="nbtn" data-act="cOpen" data-ck="${esc(c.id)}" aria-expanded="${op}"><span>${esc(c.name)}</span><span class="chev"></span></button>${op ? `<div class="ndet">${c.manager ? `<div><small>\u0645\u062F\u06CC\u0631</small><b>${esc(c.manager)}</b></div>` : ""}${c.phone ? `<div><small>\u062A\u0645\u0627\u0633</small><b class="ltr">${esc(c.phone)}</b></div>` : ""}${c.address ? `<div><small>\u0622\u062F\u0631\u0633</small><b>${esc(c.address)}</b></div>` : ""}<div class="ndb">${c.phone ? mTel(c) : ""}<button class="btn small" data-act="cEdit" data-ck="${esc(c.id)}">\u0648\u06CC\u0631\u0627\u06CC\u0634</button></div></div>` : ""}</div>`;
    };
    return `<div class="ctr"><button class="btn primary newc" data-act="newClinic">+ \u0645\u0631\u06A9\u0632 \u062C\u062F\u06CC\u062F</button></div>
  <input type="search" id="q" placeholder="\u062C\u0633\u062A\u062C\u0648\u06CC \u0645\u0631\u06A9\u0632" value="${esc(state.q)}" aria-label="\u062C\u0633\u062A\u062C\u0648" style="margin-block:4px 10px">
  <div class="seg" role="group" aria-label="\u0646\u0645\u0627\u06CC\u0634"><button data-seg="all" aria-pressed="${state.seg === "all"}">\u0647\u0645\u0647 (${faNum(all.length)})</button><button data-seg="vis" aria-pressed="${state.seg === "vis"}">\u0648\u06CC\u0632\u06CC\u062A\u200C\u0634\u062F\u0647 (${faNum(vis)})</button><button data-seg="new" aria-pressed="${state.seg === "new"}">\u0648\u06CC\u0632\u06CC\u062A\u200C\u0646\u0634\u062F\u0647 (${faNum(all.length - vis)})</button></div>
  ${list.length ? `<div class="nlist">${list.map(row).join("")}</div>` : '<div class="empty">\u0645\u0631\u06A9\u0632\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.</div>'}`;
  }
  function clinicForm() {
    const E = getC(state.editCid) || {};
    return `<form class="formbox" id="clinicForm"><label>\u0646\u0627\u0645 \u0645\u0631\u06A9\u0632<input id="f-name" required autocomplete="off" value="${esc(E.name || "")}"></label>
  <label>\u0645\u062F\u06CC\u0631<input id="f-mgr" placeholder="\u062F\u06A9\u062A\u0631 \u2026" autocomplete="off" value="${esc(E.manager || "")}"></label>
  <label>\u062A\u0644\u0641\u0646<input id="f-phone" inputmode="tel" class="ltr" autocomplete="off" value="${esc(E.phone || "")}"></label>
  <label>\u0622\u062F\u0631\u0633<input id="f-addr" autocomplete="off" value="${esc(E.address || "")}"></label>
  <label>\u0645\u0646\u0637\u0642\u0647<select id="f-dist"><option value="">\u0646\u0627\u0645\u0634\u062E\u0635</option>${["\u06F1", "\u06F2", "\u06F3", "\u06F4"].map((n) => `<option value="\u0645\u0646\u0637\u0642\u0647 ${n}"${E.district === "\u0645\u0646\u0637\u0642\u0647 " + n ? " selected" : ""}>\u0645\u0646\u0637\u0642\u0647 ${n}</option>`).join("")}</select></label>
  <div class="actions"><button class="btn primary" type="submit">\u0630\u062E\u06CC\u0631\u0647</button><button class="btn" type="button" data-act="cancelForm">\u0627\u0646\u0635\u0631\u0627\u0641</button></div></form>`;
  }
  const newBtn = '<button class="btn primary big" data-act="newClinic">+ \u0645\u0631\u06A9\u0632 \u062C\u062F\u06CC\u062F</button>';
  const fc = (v) => v ? ' class="filled"' : "";
  function dfield(label, field, iso) {
    const chips = [["\u0627\u0645\u0631\u0648\u0632", 0], ["\u06F3 \u0631\u0648\u0632 \u0628\u0639\u062F", 3], ["\u06F7 \u0631\u0648\u0632 \u0628\u0639\u062F", 7]];
    return `<div class="fld"><div class="lh"><span>${label}${iso ? ` <b>${fa(iso)}</b>` : ""}</span>${iso ? `<button class="lnk" data-act="clearDate" data-field="${field}">\u067E\u0627\u06A9\u200C\u06A9\u0631\u062F\u0646</button>` : ""}</div>
  <div class="chips">${chips.map(([t, n]) => `<button class="chip2${iso === addDays(n) ? " on" : ""}" data-act="setDate" data-field="${field}" data-off="${n}">${t}</button>`).join("")}<button class="chip2" data-act="toggleJp">\u062A\u0627\u0631\u06CC\u062E \u062F\u06CC\u06AF\u0631</button></div><div class="jw2" hidden>${jpick(field, iso || "")}</div></div>`;
  }
  const gKey = (d) => d.gid || "x" + (d.invoiceNo || "") + "|" + d.date + "|" + d.kind;
  const DT = [["catA", "\u06AF\u0631\u0628\u0647 \u0628\u0627\u0644\u063A"], ["catK", "\u06AF\u0631\u0628\u0647 \u06A9\u06CC\u062A\u0646"], ["dogS", "\u0633\u06AF \u0628\u0627\u0644\u063A \u0646\u0698\u0627\u062F \u06A9\u0648\u0686\u06A9"], ["dogL", "\u0633\u06AF \u0628\u0627\u0644\u063A \u0646\u0698\u0627\u062F \u0628\u0632\u0631\u06AF"]];
  const DP = [{ k: "b3", ik: "bucket", n: "\u0633\u0637\u0644 \u06F3 \u06A9\u06CC\u0644\u0648\u06CC\u06CC", unit: "\u0633\u0637\u0644", kg: 3 }, { k: "b2", ik: "bucket2", n: "\u0633\u0637\u0644 \u06F2 \u06A9\u06CC\u0644\u0648\u06CC\u06CC", unit: "\u0633\u0637\u0644", kg: 2 }, { k: "b10", ik: "bag", n: "\u06A9\u06CC\u0633\u0647 \u06F1\u06F0 \u06A9\u06CC\u0644\u0648\u06CC\u06CC", unit: "\u06A9\u06CC\u0633\u0647", kg: 10 }, { k: "h", ik: "half", n: "\u0628\u0633\u062A\u0647 \u0646\u06CC\u0645 \u06A9\u06CC\u0644\u0648\u06CC\u06CC", unit: "\u0628\u0633\u062A\u0647", kg: 0.5 }];
  const dlPrice = (t, p) => {
    const pk = DP[p];
    if (DT[t][0] === "catA" && pk.k === "b2") return 19e5;
    return Math.round(pk.kg * (state.set && state.set.pricePerKg || 75e4));
  };
  const kgTxt = (n) => faNum(Math.round(n * 10) / 10);
  function groupsOf(c) {
    const m = /* @__PURE__ */ new Map();
    dels(c).forEach((d) => {
      const k = gKey(d);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(d);
    });
    return [...m.entries()].map(([k, ls]) => ({ k, ls, d0: ls[0] })).sort((a, b) => String(b.d0.date).localeCompare(String(a.d0.date)));
  }
  const unitP = (d) => Number(d.unitPrice) || Number(d.plannedAmount || d.amount) / (Number(d.qty) || 1) || 0;
  function gStats(G) {
    const ls = G.ls, k = G.d0.kind;
    let tot = 0;
    ls.forEach((d) => {
      if (k === "sale") tot += Number(d.amount || 0);
      else if (k === "proforma") tot += Number(d.plannedAmount || 0);
      else if (k === "consign") tot += d.settled ? Number(d.amount || 0) : Number(d.plannedAmount || 0);
    });
    const paidT = ls.reduce((s, d) => s + paid(d), 0);
    const money = k === "sale" || k === "consign" && ls.every((d) => d.settled);
    return { tot, paidT, rem: money ? Math.max(0, tot - paidT) : 0, money, settled: k === "consign" && ls.every((d) => d.settled) };
  }
  const PAYM = { cash: "\u0646\u0642\u062F", check: "\u0686\u06A9", card: "\u06A9\u0627\u0631\u062A\u200C\u0628\u0647\u200C\u06A9\u0627\u0631\u062A \u06CC\u0627 \u062D\u0648\u0627\u0644\u0647" };
  function delGroup(c, G) {
    const t = today(), k = G.d0.kind, S = gStats(G), gk = esc(G.k), mini = (n) => state.mini.has(G.k + ":" + n);
    const cd = chkDue(G.ls.find((d) => chkDue(d)) || G.d0), late = cd && k === "consign" && !S.settled ? daysBetween(cd, t) : null;
    const ids = G.ls.map((d) => d.id).join(","), D0 = G.d0, open = mini("open");
    const qtyT = G.ls.reduce((s, d) => s + Number(d.qty || 0), 0), unitT = G.ls[0].unit;
    const pills = [];
    if (late !== null && late >= 0) pills.push(`<span class="pill s-waiting">\u067E\u06CC\u06AF\u06CC\u0631\u06CC ${late > 0 ? faNum(late) + " \u0631\u0648\u0632 \u0639\u0642\u0628" : "\u0627\u0645\u0631\u0648\u0632"}</span>`);
    if (k === "consign" && !S.settled) pills.push('<span class="pill s-called">\u062A\u0633\u0648\u06CC\u0647 \u0646\u0634\u062F\u0647</span>');
    if (S.money && S.rem > 0) pills.push(`<span class="pill s-waiting">\u0645\u0627\u0646\u062F\u0647 ${fmt(S.rem)}</span>`);
    if (S.money && !S.rem && S.tot) pills.push('<span class="pill s-ordered">\u062A\u0633\u0648\u06CC\u0647 \u0634\u062F</span>');
    let h = `<div class="gcard" data-gk="${gk}"><button class="ghb" data-act="gMini" data-m="open" aria-expanded="${open}"><span class="gtop"><span class="k k-${esc(k)}">${KIND[k] || ""}</span><b>${fa(D0.date)}</b>${D0.invoiceNo ? `<small>${esc(D0.invoiceNo)}</small>` : ""}</span><span class="gtot">${S.tot ? fmt(S.tot) + " \u062A\u0648\u0645\u0627\u0646" : ""}</span></button>
  <div class="gsum">${faNum(G.ls.length)} \u0642\u0644\u0645 \xB7 ${faNum(qtyT)} ${esc(unitT)}${pills.length ? '<span class="gpills">' + pills.join("") + "</span>" : ""}</div>`;
    if (!open) {
      if (late !== null && late >= 0) h += `<div class="gb"><button class="btn small primary" data-act="gDone" data-dids="${ids}">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0627\u0646\u062C\u0627\u0645 \u0634\u062F</button></div>`;
      return h + "</div>";
    }
    G.ls.forEach((d) => {
      h += `<div class="gl"><span>${esc(d.product)}${d.packName ? " \xB7 " + esc(d.packName) : ""}${d.batch ? " \xB7 \u0628\u0686 " + esc(d.batch) : ""}</span><b>${faNum(d.qty)} ${esc(d.unit)}${S.settled && d.soldQty !== void 0 ? " (\u0641\u0631\u0648\u0634 " + faNum(d.soldQty) + ")" : ""}</b></div>`;
    });
    if (k === "consign" && !S.settled) h += `<div class="mline ${D0.due && D0.due < t ? "due" : ""}">${D0.due ? "\u062A\u0633\u0648\u06CC\u0647 \u062A\u0627 " + fa(D0.due) : "\u062A\u0633\u0648\u06CC\u0647 \u0628\u0639\u062F \u0627\u0632 \u0641\u0631\u0648\u0634"}</div>`;
    if (S.money) h += `<div class="mline">\u062F\u0631\u06CC\u0627\u0641\u062A\u06CC ${fmt(S.paidT)} \xB7 \u0645\u0627\u0646\u062F\u0647 ${fmt(S.rem)} \u062A\u0648\u0645\u0627\u0646${S.rem && D0.due ? " \xB7 \u0633\u0631\u0631\u0633\u06CC\u062F " + fa(D0.due) : ""}</div>`;
    G.ls.flatMap((d) => (d.payments || []).map((p) => __spreadProps(__spreadValues({}, p), { did: d.id }))).forEach((p) => {
      h += `<div class="mline pl">\u062F\u0631\u06CC\u0627\u0641\u062A ${fmt(p.amount)}${p.method ? " (" + (PAYM[p.method] || "") + ")" : ""} \xB7 ${fa(p.date)} <button class="lnk" data-act="gDelPay" data-did="${esc(p.did)}" data-pid="${esc(p.id)}">\u062D\u0630\u0641</button></div>`;
    });
    if (late !== null) h += `<div class="mline ${late > 0 ? "due" : ""}">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC: ${fa(cd)}</div>`;
    h += '<div class="gb">';
    if (k === "consign" && !S.settled) h += `<button class="btn primary small" data-act="gMini" data-m="set">\u062B\u0628\u062A \u062A\u0633\u0648\u06CC\u0647</button>`;
    if (S.money && (S.rem > 0 || !S.tot)) h += `<button class="btn primary small" data-act="gMini" data-m="pay">\u062B\u0628\u062A \u067E\u0631\u062F\u0627\u062E\u062A</button>`;
    if (late !== null && late >= 0) h += `<button class="btn small" data-act="gDone" data-dids="${ids}">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0627\u0646\u062C\u0627\u0645 \u0634\u062F</button>`;
    h += `<button class="btn small" data-act="gMini" data-m="more">\u22EF</button></div>`;
    if (mini("more")) {
      const hist = G.ls.flatMap((d) => d.checks || []).sort((a, b) => String(b.date).localeCompare(String(a.date)));
      h += `<div class="mini">${hist.length ? '<div class="meta">\u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u200C\u06CC \u067E\u06CC\u06AF\u06CC\u0631\u06CC</div>' + hist.map((x) => `<div class="mline">${fa(x.date)}${x.note ? ": " + esc(x.note) : ""}</div>`).join("") : '<div class="meta">\u0647\u0646\u0648\u0632 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>'}${k === "consign" && !S.settled ? `<div class="chips"><button class="chip2" data-act="fuEvery" data-dids="${ids}" data-n="7" aria-pressed="${(Number(D0.every) || 7) === 7}">\u0647\u0631 \u06F1 \u0647\u0641\u062A\u0647</button><button class="chip2" data-act="fuEvery" data-dids="${ids}" data-n="14" aria-pressed="${Number(D0.every) === 14}">\u0647\u0631 \u06F2 \u0647\u0641\u062A\u0647</button></div>` : ""}<button class="btn small danger" data-act="gDel" data-dids="${ids}">\u062D\u0630\u0641 \u06A9\u0644 \u0627\u06CC\u0646 \u062A\u062D\u0648\u06CC\u0644</button></div>`;
    }
    if (mini("pay")) h += `<div class="mini"><label>\u0645\u0628\u0644\u063A \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC (\u062A\u0648\u0645\u0627\u0646)<input data-g="amount" type="number" min="1" inputmode="numeric" value="${S.rem || ""}"></label><div class="chips">${Object.entries(PAYM).map(([m, l], i) => `<button type="button" class="chip2" data-gm="${m}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div><div class="grid2"><button class="btn primary" data-act="gPay" data-dids="${ids}">\u062B\u0628\u062A</button><button class="btn" data-act="gMini" data-m="pay">\u0627\u0646\u0635\u0631\u0627\u0641</button></div></div>`;
    if (mini("set")) h += `<div class="mini"><div class="meta">\u062A\u0639\u062F\u0627\u062F \u0641\u0631\u0648\u0634\u200C\u0631\u0641\u062A\u0647 \u0627\u0632 \u0647\u0631 \u0642\u0644\u0645</div>${G.ls.map((d) => `<label>${esc(d.product)}${d.packName ? " \xB7 " + esc(d.packName) : ""} (\u0627\u0632 ${faNum(d.qty)})<input data-g="sold" data-did="${esc(d.id)}" data-up="${unitP(d)}" type="number" min="0" max="${esc(d.qty)}" inputmode="numeric" value="${esc(d.qty)}"></label>`).join("")}<label>\u0645\u0628\u0644\u063A \u0642\u0627\u0628\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A (\u062A\u0648\u0645\u0627\u0646)<input data-g="total" type="number" min="0" inputmode="numeric" value="${Math.round(G.ls.reduce((s, d) => s + unitP(d) * d.qty, 0))}"></label><label>\u0645\u0648\u0639\u062F \u062F\u0631\u06CC\u0627\u0641\u062A<select data-g="days"><option value="0">\u0646\u0642\u062F\u06CC</option><option value="15">\u06F1\u06F5 \u0631\u0648\u0632 \u062F\u06CC\u06AF\u0631</option><option value="30">\u06F3\u06F0 \u0631\u0648\u0632 \u062F\u06CC\u06AF\u0631</option></select></label><div class="grid2"><button class="btn primary" data-act="gSet" data-dids="${ids}">\u062B\u0628\u062A \u062A\u0633\u0648\u06CC\u0647</button><button class="btn" data-act="gMini" data-m="set">\u0627\u0646\u0635\u0631\u0627\u0641</button></div></div>`;
    return h + "</div>";
  }
  function dlForm(c) {
    const f = state.dform[c.id] || (state.dform[c.id] = { kind: "consign", lines: [], days: 0, off: 0, other: false });
    const kinds = [["consign", "\u0627\u0645\u0627\u0646\u06CC"], ["sale", "\u0641\u0631\u0648\u0634"], ["proforma", "\u067E\u06CC\u0634\u200C\u0641\u0627\u06A9\u062A\u0648\u0631"], ["sample", "\u0646\u0645\u0648\u0646\u0647"]];
    const dayOpts = f.kind === "consign" ? [[0, "\u0628\u0639\u062F \u0627\u0632 \u0641\u0631\u0648\u0634"], [30, "\u06F3\u06F0 \u0631\u0648\u0632"], [60, "\u06F6\u06F0 \u0631\u0648\u0632"]] : [[30, "\u06F3\u06F0 \u0631\u0648\u0632"], [60, "\u06F6\u06F0 \u0631\u0648\u0632"], [90, "\u06F9\u06F0 \u0631\u0648\u0632"]];
    if (f.kind === "sale" && !f.pay) f.pay = "cash";
    const priced = f.kind !== "sample";
    const rows = f.lines.map((l, i) => `<div class="lrow"><span class="ln">${faNum(i + 1)}</span><span class="lt"><b>${esc(l.product)}</b><small>${esc(l.packName)}${l.batch ? " \xB7 \u0628\u0686 " + esc(l.batch) : ""}</small></span><span class="lq">${faNum(l.qty)}</span>${priced ? `<span class="la">${fmt(l.price * l.qty)}</span>` : ""}<button class="btn small danger" data-act="dlDelLine" data-i="${i}" aria-label="\u062D\u0630\u0641">\u2715</button></div>`).join("");
    const tq = f.lines.reduce((s, l) => s + l.qty, 0), tk = f.lines.reduce((s, l) => s + l.qty * l.kg, 0), ta = f.lines.reduce((s, l) => s + l.qty * l.price, 0);
    return `<div class="dlform"><div class="kseg" style="grid-template-columns:repeat(4,1fr)">${kinds.map(([k, l]) => `<button type="button" class="kbtn" data-act="dlKind" data-k="${k}" aria-pressed="${f.kind === k}">${l}</button>`).join("")}</div>
  ${f.lines.length ? `<div class="llist">${rows}<div class="ltot"><span>\u062C\u0645\u0639 ${kgTxt(tk)} \u06A9\u06CC\u0644\u0648 \xB7 ${faNum(tq)} \u0639\u062F\u062F</span>${priced ? `<b>${fmt(ta)} \u062A\u0648\u0645\u0627\u0646</b>` : ""}</div></div>` : ""}
  <div class="entry"><div class="elbl">\u0631\u062F\u06CC\u0641 ${faNum(f.lines.length + 1)}</div>
  <div class="grid2"><label>\u0645\u062D\u0635\u0648\u0644<select data-dl="type">${DT.map((x, i) => `<option value="${i}">${x[1]}</option>`).join("")}</select></label>
  <label>\u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC<select data-dl="pack">${DP.map((x, i) => `<option value="${i}">${x.n}</option>`).join("")}</select></label></div>
  <div class="qline"><button type="button" class="stp" data-act="dlStep" data-s="-1">\u2212</button><input data-dl="qty" type="number" min="1" inputmode="numeric" placeholder="\u062A\u0639\u062F\u0627\u062F"><button type="button" class="stp" data-act="dlStep" data-s="1">+</button></div>
  <div class="chips">${[2, 5, 8, 10, 20].map((n) => `<button type="button" class="chip2" data-act="dlQ" data-n="${n}">${faNum(n)}</button>`).join("")}</div>
  <div class="grid2">${priced ? `<label>\u0642\u06CC\u0645\u062A \u0648\u0627\u062D\u062F (\u062A\u0648\u0645\u0627\u0646)<input data-dl="price" type="number" min="0" inputmode="numeric" value="${dlPrice(0, 0)}"></label>` : "<span></span>"}<label>\u0628\u0686 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)<input data-dl="batch" class="ltr"></label></div>
  <button type="button" class="btn big" data-act="dlAdd">+ \u0627\u0641\u0632\u0648\u062F\u0646 \u0631\u062F\u06CC\u0641</button></div>
  <div class="opts">${f.kind === "sale" ? `<div class="fld"><div class="lh"><span>\u0646\u0648\u0639 \u067E\u0631\u062F\u0627\u062E\u062A</span></div><div class="chips"><button type="button" class="chip2" data-act="dlPay" data-p="cash" aria-pressed="${f.pay === "cash"}">\u0646\u0642\u062F\u06CC</button><button type="button" class="chip2" data-act="dlPay" data-p="check" aria-pressed="${f.pay === "check"}">\u0686\u06A9\u06CC</button></div></div>` : ""}${f.kind === "consign" || f.kind === "sale" && f.pay === "check" ? `<div class="fld"><div class="lh"><span>${f.kind === "consign" ? "\u062A\u0633\u0648\u06CC\u0647" : "\u0633\u0631\u0631\u0633\u06CC\u062F \u0686\u06A9"}</span></div><div class="chips">${dayOpts.map(([n, l]) => `<button type="button" class="chip2" data-act="dlDays" data-n="${n}" aria-pressed="${f.days === n}">${l}</button>`).join("")}</div></div>` : ""}
  <div class="fld"><div class="lh"><span>\u062A\u0627\u0631\u06CC\u062E \u062A\u062D\u0648\u06CC\u0644</span></div><div class="chips">${[[0, "\u0627\u0645\u0631\u0648\u0632"], [-1, "\u062F\u06CC\u0631\u0648\u0632"], [-2, "\u06F2 \u0631\u0648\u0632 \u067E\u06CC\u0634"]].map(([n, l]) => `<button type="button" class="chip2" data-act="dlOff" data-n="${n}" aria-pressed="${!f.other && f.off === n}">${l}</button>`).join("")}<button type="button" class="chip2" data-act="dlOther" aria-pressed="${f.other}">\u062A\u0627\u0631\u06CC\u062E \u062F\u06CC\u06AF\u0631</button></div>${f.other ? `<div class="jw3">${jpick("", today())}</div>` : ""}</div>
  <label>\u0634\u0645\u0627\u0631\u0647 \u0641\u0627\u06A9\u062A\u0648\u0631 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)<input data-dl="inv" class="ltr" placeholder="\u0641-\u06F1\u06F0\u06F0\u06F3"></label></div>
  <div class="grid2 sfoot"><button class="btn primary" data-act="dlSave">\u062B\u0628\u062A \u0633\u0641\u0627\u0631\u0634${f.lines.length ? " (" + faNum(f.lines.length) + " \u0631\u062F\u06CC\u0641)" : ""}</button><button class="btn" data-act="dlClear">\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646</button></div></div>`;
  }
  function regSecs(c) {
    const id = c.id, st = c.status || "new";
    const gs = groupsOf(c);
    const S = gs.map((G) => gStats(G));
    const tot = S.reduce((s, x) => s + x.tot, 0), pd = S.reduce((s, x) => s + x.paidT, 0), rm = S.reduce((s, x) => s + x.rem, 0);
    const sumLine = gs.length ? `<div class="regsum"><span>${faNum(gs.length)} \u062A\u062D\u0648\u06CC\u0644</span>${tot ? `<span>\u0645\u0628\u0644\u063A ${fmt(tot)}</span>` : ""}${pd ? `<span>\u062F\u0631\u06CC\u0627\u0641\u062A\u06CC ${fmt(pd)}</span>` : ""}${rm ? `<span class="due">\u0645\u0627\u0646\u062F\u0647 ${fmt(rm)}</span>` : ""}</div>` : "";
    return `<div class="regtop"><label class="stl">\u0648\u0636\u0639\u06CC\u062A<select data-f="status"${st !== "new" ? ' class="filled"' : ""}>${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${st === k ? " selected" : ""}>${v}</option>`).join("")}</select></label><button class="btn primary" data-act="toOrder" data-oc="${esc(c.id)}">+ \u0633\u0641\u0627\u0631\u0634 \u062C\u062F\u06CC\u062F</button></div>
  ${sumLine}
  ${gs.length ? `<div class="list">${gs.map((G) => delGroup(c, G)).join("")}</div>` : '<div class="meta" style="padding:12px 0">\u0647\u0646\u0648\u0632 \u0686\u06CC\u0632\u06CC \u062A\u062D\u0648\u06CC\u0644 \u062F\u0627\u062F\u0647 \u0646\u0634\u062F\u0647.</div>'}
  <details class="more"><summary>\u062A\u0627\u0631\u06CC\u062E\u200C\u0647\u0627 \u0648 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627</summary><div class="sec dates">${dfield("\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC", "followUp", c.followUp)}${dfield("\u062A\u0627\u0631\u06CC\u062E \u0648\u06CC\u0632\u06CC\u062A", "lastVisit", c.lastVisit)}</div>${reqSec(c)}</details>`;
  }
  function reqSec(c) {
    const rs = state.requests.filter((r) => r.clinicId === c.id || !r.clinicId && r.name === c.name);
    return `<div class="sec"><div class="sh"><span>\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627</span></div>${rs.length ? rs.map((r) => `<div class="drow"><span><span class="k k-sample">${RTYPE[r.type] || RTYPE.other}</span>${r.note ? esc(r.note) : ""}${r.handled ? " (\u0627\u0646\u062C\u0627\u0645 \u0634\u062F)" : ""}</span><small>${r.createdAt ? fa(String(r.createdAt).slice(0, 10)) : ""}</small></div>`).join("") : '<div class="meta">\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>'}<button class="btn big" data-act="regReq" data-rc="${esc(c.id)}">+ \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06CC\u0627 \u0646\u062A\u06CC\u062C\u0647\u200C\u06CC \u062A\u0645\u0627\u0633</button></div>`;
  }
  function viewReg() {
    const c = getC(state.regId);
    if (!c) return viewPick();
    const st = c.status || "new";
    return `<div class="regbox" data-id="${esc(c.id)}"><div class="reghead"><div class="row1"><span class="name">${esc(c.name)}</span><span class="pill s-${esc(st)}">${STATUS[st] || STATUS.new}</span></div><div class="meta">${esc(c.district || "")}${c.address ? "\u060C " + esc(c.address) : ""}</div>${c.phone ? `<div class="prow"><span class="phone">${esc(c.phone)}</span>${/\d/.test(c.phone) ? `<button class="btn small" data-act="copy" data-v="${esc(c.phone)}">\u06A9\u067E\u06CC</button>` : ""}</div>` : ""}</div>${regSecs(c)}<div class="exp"><button class="btn small" data-act="openCard">\u067E\u0631\u0648\u0646\u062F\u0647\u200C\u06CC \u0645\u0631\u06A9\u0632</button></div></div>`;
  }
  function clinicCard(c) {
    const st = c.status || "new", due = isDue(c), sum = dSummary(c), id = c.id;
    const cls = st === "declined" ? "v-no" : visited(c) ? "v-ok" : "";
    const sub = (n) => state.sub.has(id + ":" + n) ? " open" : "";
    return `<details class="card ${cls}" data-id="${esc(id)}"${state.open.has(id) ? " open" : ""}>
  <summary><div class="row1"><span class="name">${visited(c) && st !== "declined" ? "\u2713 " : ""}${esc(c.name)}</span><span class="pill s-${esc(st)}">${STATUS[st] || STATUS.new}</span></div>
  <div class="meta"><span>${esc(c.district || "")}${c.address ? "\u060C " + esc(c.address) : ""}</span></div>
  ${c.followUp ? `<div class="fline ${due ? "due" : ""}">\u067E\u06CC\u06AF\u06CC\u0631\u06CC: ${fa(c.followUp)}${due ? " (\u06AF\u0630\u0634\u062A\u0647)" : ""}</div>` : ""}
  ${sum.length ? `<div class="dline">${sum.map((x) => `<span class="dtag">${esc(x)}</span>`).join("")}</div>` : ""}</summary>
  <div class="body">
    ${c.phone ? `<div class="prow"><span class="phone">${esc(c.phone)}</span>${/\d/.test(c.phone) ? `<button class="btn small" data-act="copy" data-v="${esc(c.phone)}">\u06A9\u067E\u06CC</button>` : ""}</div>` : ""}
    <div class="sec">${c.lastVisit ? `<div class="mline">\u0622\u062E\u0631\u06CC\u0646 \u0648\u06CC\u0632\u06CC\u062A: ${fa(c.lastVisit)}</div>` : ""}${c.followUp ? `<div class="mline ${due ? "due" : ""}">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC: ${fa(c.followUp)}${due ? " (\u06AF\u0630\u0634\u062A\u0647)" : ""}</div>` : ""}${sum.length ? "" : '<div class="mline">\u0647\u0646\u0648\u0632 \u062A\u062D\u0648\u06CC\u0644\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>'}
      <button class="btn primary big" data-cid="${esc(id)}" style="margin-top:8px">\u062B\u0628\u062A \u062A\u062D\u0648\u06CC\u0644 \u0648 \u067E\u06CC\u06AF\u06CC\u0631\u06CC</button></div>
    <details class="sub" data-sub="info"${sub("info")}><summary><span>\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0645\u0631\u06A9\u0632</span><span class="chev"></span></summary><div class="in">
      <label>\u0646\u0627\u0645 \u0645\u0631\u06A9\u0632<input data-f="name"${fc(c.name)} value="${esc(c.name || "")}"></label>
      <div class="grid2"><label>\u0645\u0646\u0637\u0642\u0647<input data-f="district"${fc(c.district)} value="${esc(c.district || "")}"></label><label>\u062A\u0644\u0641\u0646<input data-f="phone" inputmode="tel" class="ltr${c.phone ? " filled" : ""}" value="${esc(c.phone || "")}"></label></div>
      <label>\u0622\u062F\u0631\u0633<input data-f="address"${fc(c.address)} value="${esc(c.address || "")}"></label>
      <label>\u0645\u062F\u06CC\u0631<input data-f="manager"${fc(c.manager)} value="${esc(c.manager || "")}" placeholder="\u062F\u06A9\u062A\u0631 \u2026"></label>
      ${c.confidence ? `<div class="meta">\u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A: ${esc(c.confidence)}</div>` : ""}
      <div class="actions"><button class="btn small danger" data-act="delClinic">\u062D\u0630\u0641 \u0645\u0631\u06A9\u0632</button></div></div></details>
    <details class="sub" data-sub="note"${sub("note")}><summary><span>\u06CC\u0627\u062F\u062F\u0627\u0634\u062A${c.notes ? '<i class="dot"></i>' : ""}</span><span class="chev"></span></summary><div class="in">
      <textarea data-f="notes" rows="3"${fc(c.notes)} placeholder="\u062E\u0644\u0627\u0635\u0647\u200C\u06CC \u0648\u06CC\u0632\u06CC\u062A\u060C \u0646\u0638\u0631 \u062F\u06A9\u062A\u0631\u2026">${esc(c.notes || "")}</textarea></div></details>
  </div></details>`;
  }
  function followRow(c) {
    const ds = dels(c).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    return `<div class="frow"><div class="fhead"><div><b>${esc(c.name)}</b><div class="faddr">${esc(c.address || c.district || "\u0622\u062F\u0631\u0633 \u062B\u0628\u062A \u0646\u0634\u062F\u0647")}</div></div><span class="pill s-${esc(c.status || "new")}">${STATUS[c.status || "new"]}</span></div>
  ${ds.length ? `<div class="fship"><h4>\u0645\u062D\u0645\u0648\u0644\u0647\u200C\u06CC \u062A\u062D\u0648\u06CC\u0644\u06CC / \u0633\u0641\u0627\u0631\u0634</h4>${ds.map((d) => `<div class="drow"><span><span class="k k-${esc(d.kind)}">${KIND[d.kind] || ""}</span>${esc(d.product)}: ${faNum(d.qty)} ${esc(d.unit)}</span><small>${fa(d.date)}</small></div>`).join("")}</div>` : ""}
  <div class="ffoot"><small>${c.followUp ? "\u067E\u06CC\u06AF\u06CC\u0631\u06CC: " + fa(c.followUp) : "\u062A\u0627\u0631\u06CC\u062E \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647"}</small><span style="display:flex;gap:6px">${mTel(c)}<button class="btn small" data-cid="${esc(c.id)}">\u062B\u0628\u062A \u0648 \u067E\u06CC\u06AF\u06CC\u0631\u06CC</button></span></div></div>`;
  }
  function fuGroups() {
    const t = today(), g = {};
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      if (d.kind !== "consign" || d.settled) return;
      const cd = chkDue(d);
      if (!cd || cd > t) return;
      const k = c.id + "|" + gKey(d);
      (g[k] = g[k] || { c, ds: [], cd }).ds.push(d);
      if (cd < g[k].cd) g[k].cd = cd;
    }));
    return Object.values(g).sort((a, b) => a.cd.localeCompare(b.cd));
  }
  function fuRow(G) {
    const t = today(), { c, ds, cd } = G, d0 = ds[0], ev = Number(d0.every) || 7, late = daysBetween(cd, t), since = daysBetween(d0.date, t);
    const items = ds.map((d) => `${esc(d.product)} ${faNum(d.qty)} ${esc(d.unit)}`).join("\u060C ");
    const last = ds.flatMap((d) => d.checks || []).sort((a, b) => String(a.date).localeCompare(String(b.date))).pop();
    const ids = ds.map((d) => d.id).join(",");
    return `<div class="frow" data-id="${esc(c.id)}"><div class="fhead"><div><b>${esc(c.name)}</b><div class="faddr">\u0627\u0645\u0627\u0646\u06CC: ${items}</div></div><span class="pill s-waiting">${late > 0 ? faNum(late) + " \u0631\u0648\u0632 \u0639\u0642\u0628" : "\u0627\u0645\u0631\u0648\u0632"}</span></div>
  <div class="mline">\u062A\u062D\u0648\u06CC\u0644 ${fa(d0.date)}\u060C ${faNum(since)} \u0631\u0648\u0632 \u067E\u06CC\u0634${d0.due ? "\u060C \u062A\u0633\u0648\u06CC\u0647 \u062A\u0627 " + fa(d0.due) : ""}</div>${last ? `<div class="mline">\u0622\u062E\u0631\u06CC\u0646 \u067E\u06CC\u06AF\u06CC\u0631\u06CC ${fa(last.date)}${last.note ? ": " + esc(last.note) : ""}</div>` : ""}
  <input data-fn placeholder="\u0646\u062A\u06CC\u062C\u0647\u200C\u06CC \u067E\u06CC\u06AF\u06CC\u0631\u06CC (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)" style="margin-block:6px">
  <div class="ffoot"><span class="chips"><button class="chip2" data-act="fuEvery" data-dids="${ids}" data-n="7" aria-pressed="${ev === 7}">\u0647\u0631 \u06F1 \u0647\u0641\u062A\u0647</button><button class="chip2" data-act="fuEvery" data-dids="${ids}" data-n="14" aria-pressed="${ev === 14}">\u0647\u0631 \u06F2 \u0647\u0641\u062A\u0647</button></span><span style="display:flex;gap:6px">${mTel(c)}<button class="btn primary small" data-act="fuDone" data-dids="${ids}">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0627\u0646\u062C\u0627\u0645 \u0634\u062F</button></span></div></div>`;
  }
  const RES_O = ["\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0634\u062F", "\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0645\u0631\u0627\u062C\u0639\u0647", "\u0633\u0641\u0627\u0631\u0634 \u0645\u062C\u062F\u062F", "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0645\u062C\u062F\u062F", "\u0645\u0646\u062A\u0638\u0631 \u062A\u0635\u0645\u06CC\u0645", "\u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F", "\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC"];
  const RES_C = ["\u0648\u06CC\u0632\u06CC\u062A \u0634\u062F", "\u062A\u0645\u0627\u0633 \u06AF\u0631\u0641\u062A\u0645\u060C \u062C\u0648\u0627\u0628 \u062F\u0627\u062F", "\u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F", "\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0645\u0631\u0627\u062C\u0639\u0647", "\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC"];
  const RES_P = ["\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0634\u062F", "\u0645\u0646\u062A\u0638\u0631 \u062A\u0635\u0645\u06CC\u0645", "\u0633\u0641\u0627\u0631\u0634 \u0642\u0637\u0639\u06CC \u0634\u062F", "\u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F", "\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC"];
  const SLOTS = ["\u0635\u0628\u062D", "\u0638\u0647\u0631", "\u0639\u0635\u0631"];
  const OFFS = [["", "\u0628\u062F\u0648\u0646 \u062A\u0627\u0631\u06CC\u062E"], ["3", "\u06F3 \u0631\u0648\u0632"], ["7", "\u06F1 \u0647\u0641\u062A\u0647"], ["14", "\u06F2 \u0647\u0641\u062A\u0647"], ["30", "\u06F1 \u0645\u0627\u0647"]];
  const FUCATS = [["consign", "\u0627\u0645\u0627\u0646\u06CC"], ["cash", "\u0646\u0642\u062F\u06CC"], ["check", "\u0686\u06A9\u06CC"], ["proforma", "\u067E\u06CC\u0634\u200C\u0641\u0627\u06A9\u062A\u0648\u0631"], ["sample", "\u0646\u0645\u0648\u0646\u0647"], ["consult", "\u0645\u0634\u0627\u0648\u0631\u0647"], ["tech", "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0641\u0646\u06CC"], ["visit", "\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0648\u06CC\u0632\u06CC\u062A"], ["other", "\u0633\u0627\u06CC\u0631 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627"]];
  function fuItems() {
    const out = [];
    state.clinics.forEach((c) => {
      groupsOf(c).forEach((G) => {
        const k = G.d0.kind;
        if (G.ls.some((d) => d.closed)) return;
        const S = gStats(G);
        const nx = (G.ls.find((d) => d.next) || {}).next || "";
        const show = nx || k === "proforma" || k === "consign" && !S.settled || k === "sale" && S.rem > 0 || k === "sample" && !(G.ls[0].checks || []).length;
        if (!show) return;
        const due = nx || (k === "consign" && !S.settled || k === "proforma" ? chkDue(G.ls[0]) : "");
        out.push({ key: "g|" + c.id + "|" + G.k, cid: c.id, name: c.name, cat: k === "sale" ? G.d0.pay === "check" ? "check" : "cash" : k, kind: "order", G, due });
      });
      if (["new", "called"].includes(c.status || "new")) out.push({ key: "c|" + c.id, cid: c.id, name: c.name, cat: "visit", kind: "center", c, due: c.followUp || "" });
      else if (c.status === "proforma" && !groupsOf(c).some((G) => G.d0.kind === "proforma")) out.push({ key: "c|" + c.id, cid: c.id, name: c.name, cat: "proforma", kind: "center", c, due: c.followUp || "" });
    });
    state.requests.filter((r) => !r.handled).forEach((r) => {
      const c = getC(r.clinicId), ty = r.type === "sheet" ? "tech" : r.type;
      out.push({ key: "r|" + r.id, cid: r.clinicId, name: r.name || c && c.name || "", cat: ["sample", "consult", "tech", "visit"].includes(ty) ? ty : "other", kind: "req", r, due: r.next || "" });
    });
    return out;
  }
  function fuLast(it) {
    const hs = it.kind === "order" ? it.G.ls.flatMap((d) => d.checks || []) : it.kind === "req" ? it.r.log || [] : it.c.log || [];
    return hs.filter((x) => x.res).sort((a, b) => String(b.date).localeCompare(String(a.date)))[0] || null;
  }
  function fuBanner(it) {
    const l = fuLast(it), t = today();
    if (isFol(it)) return `<div class="fstat ok"><div class="fs1"><b>\u2713 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0634\u062F</b><span>${fa(l.date)}</span></div><div class="fs2"><span>\u0646\u062A\u06CC\u062C\u0647: ${esc(l.res)}${l.note ? " \xB7 " + esc(l.note) : ""}</span><span class="fnx">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC: <b>${it.due ? fa(it.due) : "\u0628\u062F\u0648\u0646 \u062A\u0627\u0631\u06CC\u062E"}</b></span></div></div>`;
    if (it.due && it.due <= t) return `<div class="fstat late"><div class="fs1"><b>\u23F0 \u0645\u0646\u062A\u0638\u0631 \u067E\u06CC\u06AF\u06CC\u0631\u06CC</b><span>${fa(it.due)}</span></div>${l ? `<div class="fs2"><span>\u0622\u062E\u0631\u06CC\u0646 \u067E\u06CC\u06AF\u06CC\u0631\u06CC ${fa(l.date)}: ${esc(l.res)}</span></div>` : ""}</div>`;
    return `<div class="fstat new"><div class="fs1"><b>\u0647\u0646\u0648\u0632 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0646\u0634\u062F\u0647</b>${it.due ? `<span>${fa(it.due)}</span>` : ""}</div></div>`;
  }
  function isFol(it) {
    const hs = it.kind === "order" ? it.G.ls.flatMap((d) => d.checks || []) : it.kind === "req" ? it.r.log || [] : it.c.log || [];
    return hs.some((x) => x.res) && !(it.due && it.due <= today());
  }
  function fuHist(it) {
    let hs = [];
    if (it.kind === "order") hs = it.G.ls.flatMap((d) => d.checks || []);
    else if (it.kind === "req") hs = it.r.log || [];
    else hs = it.c.log || [];
    hs = hs.filter((x) => x.res).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 3);
    return hs.length ? '<div class="fhist">' + hs.map((x) => `<div class="mline">${fa(x.date)}: ${esc(x.res)}${x.note ? " \xB7 " + esc(x.note) : ""}${x.next ? " \u2190 \u0628\u0639\u062F\u06CC " + fa(x.next) : ""}</div>`).join("") + "</div>" : "";
  }
  function fuPanel(it) {
    const F = state.fuF[it.key] || (state.fuF[it.key] = { res: "", off: "", slot: "\u0635\u0628\u062D", other: false });
    let h = `<div class="fupanel" data-fk="${esc(it.key)}">` + fuBanner(it);
    if (it.kind === "order") {
      const G = it.G, S = gStats(G), D = G.d0;
      h += `<div class="finv"><div class="fih"><b>${KIND[D.kind] || ""} ${D.invoiceNo ? esc(D.invoiceNo) : "(\u0628\u062F\u0648\u0646 \u0641\u0627\u06A9\u062A\u0648\u0631)"}</b><span>${fa(D.date)}</span><span class="gtot">${S.tot ? fmt(S.tot) + " \u062A\u0648\u0645\u0627\u0646" : ""}</span></div>${G.ls.map((d) => `<div class="gl"><span>${esc(d.product)}${d.packName ? " \xB7 " + esc(d.packName) : ""}</span><b>${faNum(d.qty)} ${esc(d.unit)}</b></div>`).join("")}${S.money ? `<div class="mline">\u062F\u0631\u06CC\u0627\u0641\u062A\u06CC ${fmt(S.paidT)} \xB7 \u0645\u0627\u0646\u062F\u0647 ${fmt(S.rem)} \u062A\u0648\u0645\u0627\u0646</div>` : ""}${D.due ? `<div class="mline">\u0633\u0631\u0631\u0633\u06CC\u062F ${fa(D.due)}</div>` : ""}</div>`;
    } else if (it.kind === "req") {
      const r = it.r;
      h += `<div class="finv"><div class="fih"><b>${RTYPE[r.type === "sheet" ? "tech" : r.type] || RTYPE.other}</b><span>${r.createdAt ? fa(String(r.createdAt).slice(0, 10)) : ""}</span></div>${r.note ? `<div class="mline">${esc(r.note)}</div>` : ""}${r.contact ? `<div class="mline ltr">${esc(r.contact)}</div>` : ""}</div>`;
    } else {
      const c = it.c;
      h += `<div class="finv"><div class="mline">${esc(c.manager || "")}${c.phone ? ' \xB7 <span class="ltr">' + esc(c.phone) + "</span>" : ""}</div>${c.address ? `<div class="mline">${esc(c.address)}</div>` : ""}</div>`;
    }
    if (it.kind === "order") {
      const G = it.G, sf = F.sold || {};
      h += `<details class="fmore"${F.more ? " open" : ""}><summary data-more="1">\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0628\u06CC\u0634\u062A\u0631 \xB7 \u0641\u0631\u0648\u0634 \u062A\u0627 \u0627\u0645\u0631\u0648\u0632</summary><div class="fmt"><div class="fmh"><span>\u06A9\u0627\u0644\u0627</span><span>\u062A\u062D\u0648\u06CC\u0644</span><span>\u0641\u0631\u0648\u0634\u200C\u0631\u0641\u062A\u0647</span><span>\u0645\u0627\u0646\u062F\u0647</span></div>${G.ls.map((d) => {
        const v = sf[d.id] !== void 0 ? sf[d.id] : d.soldSoFar != null ? d.soldSoFar : "", sv = Number(v) || 0;
        return `<div class="fmr"><span>${esc(d.product)}</span><span>${faNum(d.qty)}</span><input data-fs="${esc(d.id)}" type="number" min="0" max="${d.qty}" inputmode="numeric" placeholder="\u06F0" value="${esc(v)}"><b>${faNum(Math.max(0, Number(d.qty) - sv))}</b></div>`;
      }).join("")}<div class="fmn">${(() => {
        const at = G.ls.map((d) => d.soldAt).filter(Boolean).sort().pop();
        return at ? "\u0622\u062E\u0631\u06CC\u0646 \u062B\u0628\u062A \u0641\u0631\u0648\u0634: " + fa(at) : "\u0641\u0631\u0648\u0634\u200C\u0631\u0641\u062A\u0647 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646 \u062A\u0627 \u0628\u0627 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u062B\u0628\u062A \u0634\u0648\u062F";
      })()}</div></div></details>`;
    }
    const opts = it.cat === "proforma" ? RES_P : it.kind === "center" ? RES_C : RES_O;
    h += `<label>\u0646\u062A\u06CC\u062C\u0647\u200C\u06CC \u067E\u06CC\u06AF\u06CC\u0631\u06CC<select data-fu="res"><option value="">\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u2026</option>${opts.map((o) => `<option${F.res === o ? " selected" : ""}>${o}</option>`).join("")}</select></label>
  <div class="fld"><div class="lh"><span>\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC</span></div><div class="chips">${OFFS.map(([n, l]) => `<button type="button" class="chip2" data-act="fuOff" data-n="${n}" aria-pressed="${!F.other && F.off === n}">${l}</button>`).join("")}<button type="button" class="chip2" data-act="fuOther" aria-pressed="${F.other}">\u062A\u0627\u0631\u06CC\u062E \u062F\u06CC\u06AF\u0631</button></div>${F.other ? `<div class="jw3">${jpick("", today())}</div>` : ""}</div>
  <div class="grid2"><label>\u0646\u0648\u0628\u062A<select data-fu="slot">${SLOTS.map((s) => `<option${F.slot === s ? " selected" : ""}>${s}</option>`).join("")}</select></label><label>\u062A\u0648\u0636\u06CC\u062D<input data-fu="note" placeholder="\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC" value="${esc(F.note || "")}"></label></div>
  <div class="fubtns"><button class="btn primary" data-act="fuSave" data-key="${esc(it.key)}">\u062B\u0628\u062A</button>${(it.kind === "order" || it.kind === "center") && getC(it.cid) && getC(it.cid).phone ? mTel(getC(it.cid)) : ""}</div></div>`;
    return h;
  }
  function fuNewForm() {
    const F = state.fuN || (state.fuN = {});
    return `<form class="formbox" id="fuNewForm"><label>\u0645\u0631\u06A9\u0632 (\u0627\u0632 \u0644\u06CC\u0633\u062A \u0645\u0631\u0627\u06A9\u0632)<select id="n-center" required><option value="">\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0631\u06A9\u0632\u2026</option>${state.clinics.map((c) => `<option value="${esc(c.id)}"${state.fuCenter === c.id ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
  <label>\u0646\u0648\u0639<select id="n-type"><optgroup label="\u062F\u0631\u062E\u0648\u0627\u0633\u062A"><option value="req:sample">\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0633\u0645\u067E\u0644</option><option value="req:consult">\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0645\u0634\u0627\u0648\u0631\u0647</option><option value="req:visit">\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u06CC\u0632\u06CC\u062A</option><option value="req:tech">\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0641\u0646\u06CC</option><option value="req:other">\u0633\u0627\u06CC\u0631 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627</option></optgroup><optgroup label="\u0646\u062A\u06CC\u062C\u0647\u200C\u06CC \u062A\u0645\u0627\u0633"><option value="call:\u062C\u0648\u0627\u0628 \u062F\u0627\u062F">\u062A\u0645\u0627\u0633 \u06AF\u0631\u0641\u062A\u0645\u060C \u062C\u0648\u0627\u0628 \u062F\u0627\u062F</option><option value="call:\u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F">\u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F</option><option value="call:\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0648\u06CC\u0632\u06CC\u062A">\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0648\u06CC\u0632\u06CC\u062A</option><option value="call:\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC">\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC</option></optgroup></select></label>
  <label>\u062A\u0648\u0636\u06CC\u062D<textarea id="n-note" rows="2"></textarea></label>
  <div class="actions"><button class="btn primary" type="submit">\u0630\u062E\u06CC\u0631\u0647</button><button class="btn" type="button" data-act="cancelForm">\u0627\u0646\u0635\u0631\u0627\u0641</button></div></form>`;
  }
  function viewToday() {
    const t = today(), all = fuItems(), dueI = all.filter((i) => i.due && i.due <= t);
    const row = (i, pn = true) => {
      const late = i.due && i.due <= t;
      const tag = i.kind === "order" ? fa(i.G.d0.date) : i.kind === "req" ? RTYPE[i.r.type === "sheet" ? "tech" : i.r.type] || "\u0633\u0627\u06CC\u0631" : "";
      return `<div class="frowx"><button class="fubtn" data-act="fuOpen" data-key="${esc(i.key)}" aria-expanded="${state.fuOpen === i.key}"><span class="fn">${esc(i.name)}</span><span class="ft">${tag ? `<small>${tag}</small>` : ""}${late ? `<span class="pill s-waiting">${i.due < t ? faNum(daysBetween(i.due, t)) + " \u0631\u0648\u0632 \u0639\u0642\u0628" : "\u0627\u0645\u0631\u0648\u0632"}</span>` : ""}</span></button>${pn && state.fuOpen === i.key ? fuPanel(i) : ""}</div>`;
    };
    const ft = state.fuTab || "sched";
    let h = `<div class="topact"><button class="btn primary big" data-act="newFu">+ \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06CC\u0627 \u0646\u062A\u06CC\u062C\u0647\u200C\u06CC \u062A\u0645\u0627\u0633</button></div>` + (state.showForm === "fuNew" ? fuNewForm() : "");
    h += `<div class="seg" role="group"><button data-act="fuTab" data-v="sched" aria-pressed="${ft === "sched"}">\u0628\u0631\u0646\u0627\u0645\u0647\u200C\u06CC \u067E\u06CC\u06AF\u06CC\u0631\u06CC</button><button data-act="fuTab" data-v="cats" aria-pressed="${ft === "cats"}">\u0645\u0631\u0627\u06A9\u0632</button></div>`;
    if (ft === "sched") {
      const cl2 = [];
      state.clinics.forEach((c) => groupsOf(c).forEach((G) => {
        if (G.ls.some((d) => d.closed)) {
          const k = G.d0.kind;
          cl2.push({ key: "g|" + c.id + "|" + G.k, cid: c.id, name: c.name, cat: k === "sale" ? G.d0.pay === "check" ? "check" : "cash" : k, kind: "order", G, due: "" });
        }
      }));
      const act = all.filter((i) => i.kind !== "req" || i.due || true).sort((a, b) => (a.due ? 0 : 1) - (b.due ? 0 : 1) || String(a.due).localeCompare(String(b.due)));
      const what = (i) => i.kind === "order" ? (i.G.d0.kind === "sale" ? i.G.d0.pay === "check" ? "\u0641\u0631\u0648\u0634 \u0686\u06A9\u06CC" : "\u0641\u0631\u0648\u0634 \u0646\u0642\u062F\u06CC" : i.G.d0.kind === "proforma" && i.G.d0.pre ? "\u067E\u06CC\u0634\u200C\u0641\u0631\u0648\u0634" : KIND[i.G.d0.kind] || "") + " \xB7 " + i.G.ls.map((d) => d.product + " " + faNum(d.qty) + " " + d.unit).slice(0, 2).join("\u060C ") : i.kind === "req" ? RTYPE[i.r.type === "sheet" ? "tech" : i.r.type] || "\u062F\u0631\u062E\u0648\u0627\u0633\u062A" : "\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0648\u06CC\u0632\u06CC\u062A";
      const grp = (l) => {
        const m = /* @__PURE__ */ new Map();
        l.forEach((i) => {
          const k = i.cid || "n:" + i.name;
          if (!m.has(k)) m.set(k, []);
          m.get(k).push(i);
        });
        return [...m.entries()].map(([k, its]) => ({ key: "m|" + k, name: its[0].name, its, due: its.map((x) => x.due).filter(Boolean).sort()[0] || "" }));
      };
      const rw = (g) => {
        const late = g.due && g.due <= t, op = state.fuOpen === g.key || g.its.some((x) => x.key === state.fuOpen);
        return `<div class="frowx"><button class="fubtn sch" data-act="fuOpen" data-key="${esc(g.key)}" aria-expanded="${op}"><span class="fn">${esc(g.name)}<small>${g.its.map((x) => esc(what(x))).join(" \u2039 ")}</small></span><span class="ft">${g.its.every(isFol) ? '<span class="pill s-ordered">\u2713 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0634\u062F</span>' : ""}${g.due ? `<span class="pill ${late ? "s-waiting" : "s-sample"}">${g.its.every(isFol) ? "\u0628\u0639\u062F\u06CC " : ""}${fa(g.due)}</span>` : "<small>\u0628\u062F\u0648\u0646 \u062A\u0627\u0631\u06CC\u062E</small>"}</span></button>${op ? `<div class="mgrp">${g.its.map((x) => `<div class="mitem"><div class="mh">${esc(what(x))}${x.kind === "order" ? ` <small>\xB7 \u062A\u0627\u0631\u06CC\u062E \u0633\u0641\u0627\u0631\u0634 ${fa(x.G.d0.date)}</small>` : ""}${x.due ? ` <small>\xB7 \u067E\u06CC\u06AF\u06CC\u0631\u06CC ${fa(x.due)}</small>` : ""}</div>${fuPanel(x)}</div>`).join("")}</div>` : ""}</div>`;
      };
      const G1 = grp(act), todo = G1.filter((g) => !g.its.every(isFol)), dn = G1.filter((g) => g.its.every(isFol));
      return h + (todo.length ? `<div class="olist">${todo.map(rw).join("")}</div>` : '<div class="empty">\u0647\u0645\u0647\u200C\u06CC \u067E\u06CC\u06AF\u06CC\u0631\u06CC\u200C\u0647\u0627 \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647 \u{1F389}</div>') + (dn.length ? `<div class="fdiv"><span>\u067E\u06CC\u06AF\u06CC\u0631\u06CC\u200C\u0634\u062F\u0647\u200C\u0647\u0627 \xB7 ${faNum(dn.length)}</span></div><div class="olist">${dn.map((g) => rw(g).replace('class="fubtn sch"', 'class="fubtn sch fol"')).join("")}</div>` : "") + (cl2.length ? `<details class="grp"><summary><h2>\u0622\u0631\u0634\u06CC\u0648 <span class="n">${faNum(grp(cl2).length)}</span></h2><span class="chev"></span></summary><div class="olist">${grp(cl2).map(rw).join("")}</div></details>` : "");
    }
    h += `<details class="grp ${dueI.length ? "glate" : "goff"}" open><summary><h2>\u0627\u0645\u0631\u0648\u0632 \u0648 \u0639\u0642\u0628\u200C\u0627\u0641\u062A\u0627\u062F\u0647 <span class="n${dueI.length ? " nlate" : ""}">${faNum(dueI.length)}</span></h2><span class="chev"></span></summary>${dueI.length ? `<div class="list">${dueI.sort((a, b) => a.due.localeCompare(b.due)).map((i) => row(i).replace('class="fubtn"', 'class="fubtn cen late"')).join("")}</div>` : '<div class="empty">\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0639\u0642\u0628\u200C\u0627\u0641\u062A\u0627\u062F\u0647\u200C\u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u0645.</div>'}</details>`;
    const cats = FUCATS.map(([k, l]) => ({ k, l, items: all.filter((i) => i.cat === k) })).filter((x) => x.items.length || !["other", "tech"].includes(x.k));
    cats.sort((x, y) => (y.items.length > 0) - (x.items.length > 0));
    cats.forEach(({ k, l, items }) => {
      const on = items.length > 0;
      h += `<details class="grp ${on ? "gon" : "goff"}"${items.some((i) => i.key === state.fuOpen) ? " open" : ""}><summary><h2>${l} <span class="n${on ? " non" : ""}">${faNum(items.length)}</span></h2><span class="chev"></span></summary>${on ? `<div class="list">${items.map((i) => row(i, !(i.due && i.due <= t)).replace('class="fubtn"', isFol(i) ? 'class="fubtn cen fol"' : 'class="fubtn cen"')).join("")}</div>` : '<div class="empty">\u0645\u0648\u0631\u062F\u06CC \u0646\u06CC\u0633\u062A.</div>'}</details>`;
    });
    return h;
  }
  function fuKeep(box) {
    const k = box.dataset.fk, F = state.fuF[k] || (state.fuF[k] = {});
    const g = (n) => box.querySelector('[data-fu="' + n + '"]');
    if (g("res")) F.res = g("res").value;
    if (g("slot")) F.slot = g("slot").value;
    if (g("note")) F.note = g("note").value;
    const ss = box.querySelectorAll("[data-fs]");
    if (ss.length) {
      F.sold = {};
      ss.forEach((x) => {
        if (x.value !== "") F.sold[x.dataset.fs] = x.value;
      });
    }
    const dm = box.querySelector("details.fmore");
    if (dm) F.more = dm.open;
  }
  function viewDeliv() {
    const rows = [];
    state.clinics.forEach((c) => dels(c).forEach((d) => rows.push(__spreadProps(__spreadValues({}, d), { clinic: c.name }))));
    rows.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    let h = '<h2 class="pg">\u062C\u0645\u0639 \u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627</h2>' + totalsHtml();
    const withD = state.clinics.filter((c) => dels(c).length).sort((a, b) => String(dels(b).map((d) => d.date).sort().pop()).localeCompare(String(dels(a).map((d) => d.date).sort().pop())));
    if (withD.length) {
      h += '<h2 class="pg">\u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u06A9\u0644\u06CC\u0646\u06CC\u06A9</h2><div class="list">' + withD.map(followRow).join("") + "</div>";
    }
    return h;
  }
  const mTel = (c) => c.phone && /\d/.test(c.phone) ? `<a class="tel" href="tel:${esc(String(c.phone).replace(/[^\d+]/g, ""))}" aria-label="\u062A\u0645\u0627\u0633">\u062A\u0645\u0627\u0633</a>` : "";
  const mRow = (c, line, pill, cls) => `<div class="xrow mr"><button class="pickbtn" data-cid="${esc(c.id)}"><span class="mcol"><b>${esc(c.name)}</b><small class="sline ${cls || ""}">${line}</small><span class="mp">${pill}</span></span></button>${mTel(c)}</div>`;
  const mSec = (title, arr, fn, empty) => `<div class="xcard"><h2>${title} ${arr.length ? `<span class="n">${faNum(arr.length)}</span>` : ""}</h2>${arr.length ? `<div class="list">${arr.map(fn).join("")}</div>` : `<div class="empty">${empty}</div>`}</div>`;
  function mBlocks(mt, t, keys) {
    const row = mRow, sec = mSec;
    let h = "";
    if (keys.includes("over")) h += sec("\u067E\u0648\u0644\u200C\u0647\u0627\u06CC \u0633\u0631\u0631\u0633\u06CC\u062F\u06AF\u0630\u0634\u062A\u0647", mt.over, ({ c, d }) => row(c, `${esc(d.product)}\u060C \u0633\u0631\u0631\u0633\u06CC\u062F ${fa(d.due)} (${faNum(daysBetween(d.due, t))} \u0631\u0648\u0632 \u06AF\u0630\u0634\u062A\u0647)`, `<span class="pill s-declined">${fmt(rem(d))}</span>`, "due"), "\u067E\u0648\u0644 \u0633\u0631\u0631\u0633\u06CC\u062F\u06AF\u0630\u0634\u062A\u0647\u200C\u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u0645.");
    if (keys.includes("soon")) h += sec("\u0633\u0631\u0631\u0633\u06CC\u062F \u062A\u0627 \u0647\u0641\u062A \u0631\u0648\u0632 \u0622\u06CC\u0646\u062F\u0647", mt.soon, ({ c, d }) => row(c, `${esc(d.product)}\u060C \u0633\u0631\u0631\u0633\u06CC\u062F ${fa(d.due)}`, `<span class="pill s-waiting">${fmt(rem(d))}</span>`), "\u0633\u0631\u0631\u0633\u06CC\u062F \u0646\u0632\u062F\u06CC\u06A9\u06CC \u0646\u062F\u0627\u0631\u06CC\u0645.");
    if (keys.includes("cons")) h += sec("\u0627\u0645\u0627\u0646\u06CC\u200C\u0647\u0627 \u0628\u0631\u0627\u06CC \u062A\u0633\u0648\u06CC\u0647", mt.cons, ({ c, d }) => row(c, `${esc(d.product)}: ${faNum(d.qty)} ${esc(d.unit)}\u060C \u062A\u0633\u0648\u06CC\u0647 \u062A\u0627 ${fa(d.due)}${d.due < t ? " (\u06AF\u0630\u0634\u062A\u0647)" : ""}`, `<span class="pill s-sample">\u0627\u0645\u0627\u0646\u06CC</span>`, d.due < t ? "due" : ""), "\u0627\u0645\u0627\u0646\u06CC \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0633\u0648\u06CC\u0647 \u0646\u062F\u0627\u0631\u06CC\u0645.");
    if (keys.includes("chk")) h += sec("\u0633\u0631\u06A9\u0634\u06CC \u0627\u0632 \u0645\u062D\u0635\u0648\u0644", mt.chk, ({ c, d, cd }) => row(c, `${(d.checks || []).length === 0 ? "\u062A\u0645\u0627\u0633 \u06F7 \u0631\u0648\u0632\u0647" : "\u0633\u0631\u06A9\u0634\u06CC \u06F3\u06F0 \u0631\u0648\u0632\u0647"}\u060C ${esc(d.product)}\u060C \u0645\u0648\u0639\u062F ${fa(cd)}`, `<span class="pill s-visited">${cd <= t ? "\u0627\u0645\u0631\u0648\u0632" : "\u0628\u0647\u200C\u0632\u0648\u062F\u06CC"}</span>`, cd < t ? "due" : ""), "\u0633\u0631\u06A9\u0634\u06CC \u0639\u0642\u0628\u200C\u0627\u0641\u062A\u0627\u062F\u0647\u200C\u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u0645.");
    return h;
  }
  function totalsHtml() {
    const m = {};
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      const k = d.kind + "|" + d.product + "|" + d.unit;
      m[k] = (m[k] || 0) + Number(d.qty || 0);
    }));
    return Object.keys(m).length ? '<div class="totals">' + Object.entries(m).map(([k, q]) => {
      const [kind, p, u] = k.split("|");
      return `<div class="tot"><b>${faNum(q)}</b> ${esc(u)}<span>${KIND[kind]} ${esc(p)}</span></div>`;
    }).join("") + "</div>" : '<div class="empty">\u0647\u0646\u0648\u0632 \u062A\u062D\u0648\u06CC\u0644\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647. \u0627\u0632 \u062F\u0627\u062E\u0644 \u06A9\u0627\u0631\u062A \u0647\u0631 \u06A9\u0644\u06CC\u0646\u06CC\u06A9\u060C \xAB\u062A\u062D\u0648\u06CC\u0644 \u0645\u062D\u0635\u0648\u0644\xBB \u0631\u0627 \u067E\u0631 \u06A9\u0646\u06CC\u062F.</div>';
  }
  function viewMoney() {
    if (!state.loaded) return '<div class="empty">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>';
    const t = today(), mt = moneyTasks();
    let tot = 0, got = 0, left = 0;
    const by = {};
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      const A = amt(d);
      if (A) {
        tot += A;
        got += Math.min(A, paid(d));
        left += rem(d);
        if (rem(d) > 0) by[c.id] = (by[c.id] || 0) + rem(d);
      }
    }));
    const row = mRow, sec = mSec;
    let h = `<div class="kpis"><div class="kpi"><b>${fmt(tot)}</b><span>\u06A9\u0644 \u0641\u0631\u0648\u0634 (\u062A\u0648\u0645\u0627\u0646)</span></div><div class="kpi"><b>${fmt(got)}</b><span>\u062F\u0631\u06CC\u0627\u0641\u062A\u200C\u0634\u062F\u0647</span></div><div class="kpi"><b class="${left ? "due" : ""}">${fmt(left)}</b><span>\u0645\u0627\u0646\u062F\u0647</span></div></div>`;
    h += `<div class="xcard"><h2>\u062C\u0645\u0639 \u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627</h2>${totalsHtml()}<div class="exp"><button class="btn small" data-go="deliv">\u0641\u0647\u0631\u0633\u062A \u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627 \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0645\u0631\u06A9\u0632</button> <button class="btn small" data-go="rep">\u06AF\u0632\u0627\u0631\u0634 \u0645\u0627\u0647\u0627\u0646\u0647 \u0648 \u0627\u06A9\u0633\u0644</button></div></div>`;
    h += mBlocks(mt, t, ["over", "soon", "cons", "chk"]);
    const debt = state.clinics.filter((c) => by[c.id]).sort((a, b) => by[b.id] - by[a.id]);
    if (debt.length) h += `<div class="xcard"><h2>\u0645\u0627\u0646\u062F\u0647 \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0645\u0631\u06A9\u0632</h2><div class="list">${debt.map((c) => row(c, esc(c.district || ""), `<span class="pill s-waiting">${fmt(by[c.id])}</span>`)).join("")}</div></div>`;
    return h;
  }
  function viewRequests() {
    let h = "";
    h += '<div class="tools"><button class="btn primary" data-act="newReq">+ \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A</button></div>';
    if (state.showForm === "req") h += `<form class="formbox" id="reqForm"><label>\u0645\u0631\u06A9\u0632<select id="r-center"><option value="">\u0627\u0646\u062A\u062E\u0627\u0628 \u0627\u0632 \u0645\u0631\u0627\u06A9\u0632 \u062B\u0628\u062A\u200C\u0634\u062F\u0647</option>${state.clinics.map((c) => `<option value="${esc(c.id)}"${state.reqCenter === c.id ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label><label>\u06CC\u0627 \u0645\u0631\u06A9\u0632 \u062A\u0627\u0632\u0647: \u0641\u0642\u0637 \u0627\u0633\u0645\u0634 \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633<input id="r-name"></label><div class="hint">\u0645\u0631\u06A9\u0632 \u062A\u0627\u0632\u0647 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0647 \xAB\u0645\u0631\u0627\u06A9\u0632\xBB \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</div>
    <div class="grid2"><label>\u0646\u0648\u0639<select id="r-type">${Object.entries(RTYPE).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
    <label>\u0634\u0645\u0627\u0631\u0647 \u062A\u0645\u0627\u0633<input id="r-contact" inputmode="tel" class="ltr"></label></div>
    <label>\u062A\u0648\u0636\u06CC\u062D<textarea id="r-note" rows="2"></textarea></label>
    <div class="actions"><button class="btn primary" type="submit">\u0630\u062E\u06CC\u0631\u0647</button><button class="btn" type="button" data-act="cancelForm">\u0627\u0646\u0635\u0631\u0627\u0641</button></div></form>`;
    const rs = state.requests;
    if (!state.loaded) h += '<div class="empty">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>';
    else if (!rs.length) h += '<div class="empty">\u0647\u0646\u0648\u0632 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>';
    else h += '<div class="list">' + rs.map((r) => `<div class="card req ${r.handled ? "done" : ""}" data-rid="${esc(r.id)}">
    <div class="row1"><span class="name">${esc(r.name)}</span><span class="tag">${RTYPE[r.type] || RTYPE.other}</span></div>
    <div class="meta"><span>\u0645\u0646\u0628\u0639: ${SRC[r.source] || esc(r.source || "")}</span>${r.contact ? `<span class="phone">${esc(r.contact)}</span>` : ""}${r.createdAt ? `<span>${fa(String(r.createdAt).slice(0, 10))}</span>` : ""}</div>
    ${r.note ? `<div>${esc(r.note)}</div>` : ""}
    <div class="actions"><button class="btn small" data-act="toggleReq">${r.handled ? "\u0628\u0631\u06AF\u0631\u062F\u0627\u0646\u062F\u0646 \u0628\u0647 \u0628\u0627\u0632" : "\u0627\u0646\u062C\u0627\u0645 \u0634\u062F"}</button><button class="btn small" data-act="delReq">\u062D\u0630\u0641</button></div></div>`).join("") + "</div>";
    return h;
  }
  function render() {
    const m = document.getElementById("main");
    const fid = document.activeElement && document.activeElement.id;
    const titles = { ledger: "\u062F\u0641\u062A\u0631 \u0641\u0631\u0648\u0634 \u0648 \u067E\u0631\u062F\u0627\u062E\u062A", admin: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0648 \u062F\u0633\u062A\u0631\u0633\u06CC\u200C\u0647\u0627", clinics: "\u0647\u0645\u0647\u200C\u06CC \u0645\u0631\u0627\u06A9\u0632", today: "\u06A9\u0627\u0631\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632", deliv: "\u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627", money: "\u067E\u0648\u0644 \u0648 \u0633\u0631\u06A9\u0634\u06CC", rep: "\u06AF\u0632\u0627\u0631\u0634 \u0645\u0627\u0647\u0627\u0646\u0647", reg: "\u067E\u0631\u0648\u0646\u062F\u0647\u200C\u06CC \u0645\u0631\u06A9\u0632", requests: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627", pick: "\u062B\u0628\u062A: \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0631\u06A9\u0632", inv: "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0648 \u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644", invnew: "\u0633\u0646\u062F \u062C\u062F\u06CC\u062F", invview: "\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0633\u0646\u062F", set: "\u0642\u06CC\u0645\u062A\u200C\u0647\u0627 \u0648 \u0645\u0634\u062E\u0635\u0627\u062A" };
    const TABACT = { home: "home", money: "home", deliv: "home", rep: "home", order: "order", reg: "clinics", clinics: "clinics", today: "today", requests: "today", inv: "inv", invnew: "inv", invview: "inv", set: "inv" };
    const active = TABACT[state.tab] || "";
    document.getElementById("tiles").innerHTML = [["home", "\u062E\u0627\u0646\u0647"], ["clinics", "\u0645\u0631\u0627\u06A9\u0632"], ["order", "\u0633\u0641\u0627\u0631\u0634\u0627\u062A"], ["today", "\u067E\u06CC\u06AF\u06CC\u0631\u06CC"], ["inv", "\u0641\u0627\u06A9\u062A\u0648\u0631"]].filter((x) => window.__tabOk(x[0])).map(([k, l]) => `<button class="tile" data-tab="${k}" aria-pressed="${active === k}"><b>${l}</b></button>`).join("");
    if (window.__syncSide) window.__syncSide(active);
    const topTabs = ["home", "clinics", "order", "today", "inv"];
    const backTo = { reg: "clinics", invnew: "inv", invview: "inv", set: "inv", requests: "today", money: "home", deliv: "home", rep: "home" }[state.tab] || "home";
    const nv = document.getElementById("nav");
    nv.hidden = topTabs.includes(state.tab);
    nv.querySelector("button").dataset.tab = backTo;
    document.getElementById("navTitle").textContent = titles[state.tab] || "";
    {
      const sh = document.getElementById("sheet"), want = state.showForm === "clinic";
      if (want && !sh.dataset.on) {
        sh.dataset.on = "1";
        sh.innerHTML = '<div class="sheetbg"><div class="sheet" role="dialog" aria-label="\u0645\u0631\u06A9\u0632"><div class="sh2"><h2>' + (state.editCid ? "\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0645\u0631\u06A9\u0632" : "\u0645\u0631\u06A9\u0632 \u062C\u062F\u06CC\u062F") + '</h2><button class="btn small" data-act="cancelForm">\u2715</button></div>' + clinicForm() + "</div></div>";
      } else if (!want && sh.dataset.on) {
        delete sh.dataset.on;
        sh.innerHTML = "";
      }
    }
    m.innerHTML = window.extTabs && window.extTabs[state.tab] ? window.extTabs[state.tab]() : typeof invView === "function" && ["inv", "invnew", "invview", "set"].includes(state.tab) ? invView() : state.tab === "home" ? viewHome() : state.tab === "order" ? viewOrder() : state.tab === "clinics" ? viewClinics() : state.tab === "today" ? viewToday() : state.tab === "deliv" ? viewDeliv() : state.tab === "money" ? viewMoney() : state.tab === "reg" ? viewReg() : state.tab === "rep" ? viewRep() : viewRequests();
    if (fid === "q" || fid === "pq") {
      const q = document.getElementById(fid);
      if (q) {
        q.focus();
        q.setSelectionRange(q.value.length, q.value.length);
      }
    }
  }
  async function save(id, patch) {
    const c = state.clinics.find((x) => x.id === id);
    if (c) Object.assign(c, patch);
    if (!db) {
      toast("\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0645\u0627\u06CC\u0634 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A");
      return;
    }
    try {
      await db.collection("clinics").doc(id).update(patch);
    } catch (e) {
      toast("\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F: " + (e.message || e.code || "\u062E\u0637\u0627"));
    }
  }
  const idOf = (el) => {
    var _a;
    return (_a = el.closest("[data-id]")) == null ? void 0 : _a.dataset.id;
  };
  const getC = (id) => state.clinics.find((x) => x.id === id);
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.cat) {
      if (state.tab !== "home") {
        state.tab = "home";
        state.cat = t.dataset.cat;
      } else state.cat = state.cat === t.dataset.cat ? "" : t.dataset.cat;
      state.showForm = null;
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (t.dataset.go) {
      const g = t.dataset.go.split("|");
      state.tab = g[0];
      state.seg = g[1] || "all";
      state.filter = g[2] || "all";
      state.showForm = g[3] || null;
      state.q = "";
      state.pq = "";
      state.district = "all";
      state.grp = { new: true, vis: true };
      window.scrollTo(0, 0);
      render();
      return;
    }
    if (t.dataset.cid) {
      state.tab = "reg";
      state.regId = t.dataset.cid;
      state.showForm = null;
      if (t.dataset.add) state.addDel.add(t.dataset.cid);
      window.scrollTo(0, 0);
      render();
      return;
    }
    if (t.dataset.tab) {
      state.tab = t.dataset.tab;
      state.showForm = null;
      window.scrollTo(0, 0);
      render();
      return;
    }
    if (t.dataset.osec) {
      state.osec = t.dataset.osec;
      state.showForm = null;
      render();
      return;
    }
    if (t.dataset.seg) {
      state.seg = t.dataset.seg;
      state.filter = "all";
      if (state.seg === "new") state.grp.new = true;
      if (state.seg === "vis") state.grp.vis = true;
      render();
      return;
    }
    if (t.dataset.kind) {
      t.parentElement.querySelectorAll(".kbtn").forEach((b) => b.setAttribute("aria-pressed", b === t));
      const f = t.closest(".dform"), k = t.dataset.kind;
      if (f) {
        const mf = f.querySelector(".mfld");
        mf.hidden = k === "sample";
        f.querySelector(".amtl").hidden = k === "consign";
        f.querySelector(".duel").textContent = k === "consign" ? "\u062A\u0633\u0648\u06CC\u0647 \u062A\u0627" : "\u0633\u0631\u0631\u0633\u06CC\u062F \u067E\u0631\u062F\u0627\u062E\u062A";
        const cash = f.querySelector(".cash");
        cash.hidden = k === "consign";
        if (k === "consign" && cash.getAttribute("aria-pressed") === "true") {
          cash.setAttribute("aria-pressed", "false");
          f.querySelector('[data-days="15"]').setAttribute("aria-pressed", "true");
        }
      }
      return;
    }
    if (t.dataset.days !== void 0) {
      t.parentElement.querySelectorAll("[data-days]").forEach((b) => b.setAttribute("aria-pressed", b === t));
      return;
    }
    if (t.dataset.rm !== void 0) {
      state.rm = t.dataset.rm;
      render();
      return;
    }
    if (t.dataset.filter) {
      state.filter = t.dataset.filter;
      render();
      return;
    }
    const a = t.dataset.act;
    if (!a) return;
    const id = idOf(t), c = id && getC(id);
    if (a === "newClinic") {
      state.editCid = "";
      state.showForm = "clinic";
      render();
    } else if (a === "ordNew") {
      state.ord = newOrd();
      state.ord.open = true;
      render();
      window.scrollTo(0, 0);
    } else if (a === "ordClose") {
      state.ord = newOrd();
      render();
    } else if (a === "ordAdd") {
      state.ord.lines.push({ ti: 0, pi: 1, qty: "", price: null });
      render();
    } else if (a === "ordDel") {
      state.ord.lines.splice(Number(t.dataset.i), 1);
      render();
    } else if (a === "ordDays") {
      state.ord.days = Number(t.dataset.n);
      render();
    } else if (a === "ordOff") {
      state.ord.off = Number(t.dataset.n);
      state.ord.other = false;
      render();
    } else if (a === "ordOther") {
      state.ord.other = !state.ord.other;
      render();
    } else if (a === "ordOpen") {
      const k = t.dataset.key;
      if (state.ordOpen === k) {
        state.ordOpen = "";
      } else {
        state.ordOpen = k;
        const gk = k.split("|").slice(1).join("|");
        state.mini.add(gk + ":open");
      }
      render();
    } else if (a === "trNav") {
      const M = state.trM, n = Number(t.dataset.n);
      let jm = M.jm + n, jy = M.jy;
      if (jm > 12) {
        jm = 1;
        jy++;
      }
      if (jm < 1) {
        jm = 12;
        jy--;
      }
      state.trM = { jy, jm };
      render();
    } else if (a === "sumOpen") {
      state.sumOpen = state.sumOpen === t.dataset.k ? "" : t.dataset.k;
      render();
    } else if (a === "fuTab") {
      state.fuTab = t.dataset.v;
      render();
    } else if (a === "cOpen") {
      state.cOpen = state.cOpen === t.dataset.ck ? "" : t.dataset.ck;
      render();
    } else if (a === "cEdit") {
      state.editCid = t.dataset.ck;
      state.showForm = "clinic";
      render();
    } else if (a === "ordSave") {
      const o = state.ord, c2 = getC(o.cid);
      if (!c2) {
        toast("\u0645\u0631\u06A9\u0632 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646");
        return;
      }
      const ls = o.lines.filter((l) => Number(l.qty) > 0);
      if (!ls.length) {
        toast("\u062A\u0639\u062F\u0627\u062F \u062D\u062F\u0627\u0642\u0644 \u06CC\u06A9 \u0631\u062F\u06CC\u0641 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646");
        return;
      }
      const box = t.closest(".ordform");
      let date = o.other ? readJ(box.querySelector(".jp")) : addDays(o.off);
      if (!date) date = today();
      const gid = String(Date.now()), kind = o.type === "cash" || o.type === "check" ? "sale" : o.type === "presale" ? "proforma" : o.type, isCheck = o.type === "check", days = o.days;
      const nd = ls.map((l, i) => {
        const pk = DP[l.pi], q = Number(l.qty), pr = ordRowPrice(l);
        const d = __spreadProps(__spreadValues({ id: gid + "-" + i, gid, kind }, o.type === "presale" ? { pre: 1 } : {}), { product: DT[l.ti][1], packName: pk.n, unit: pk.unit, kg: pk.kg, qty: q, date, checks: [], payments: [], tk: DT[l.ti][0], pk: pk.ik });
        if (kind === "sale") d.pay = isCheck ? "check" : "cash";
        if (kind !== "sample") {
          d.unitPrice = pr;
          if ((kind === "consign" || isCheck) && days > 0) d.due = addTo(date, days);
          if (kind === "sale") d.amount = pr * q;
          else {
            d.settled = false;
            d.plannedAmount = pr * q;
          }
        }
        return d;
      });
      const patch = { deliveries: [...dels(c2), ...nd] };
      if (kind === "sale") {
        if (c2.status !== "ordered") patch.status = "ordered";
      } else if (["new", "called", "proforma", void 0, ""].includes(c2.status)) patch.status = kind === "consign" ? "ordered" : isPF(kind) ? "proforma" : "sample";
      if (!c2.lastVisit) patch.lastVisit = date;
      await save(c2.id, patch);
      state.ord = newOrd();
      state.ordOpen = "";
      toast("\u2713 \u0633\u0641\u0627\u0631\u0634 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F");
      render();
      window.scrollTo(0, 0);
    } else if (a === "newReq") {
      state.reqCenter = "";
      state.showForm = "req";
      render();
    } else if (a === "cancelForm") {
      state.showForm = null;
      render();
    } else if (a === "copy") {
      try {
        await navigator.clipboard.writeText(t.dataset.v);
        toast("\u0634\u0645\u0627\u0631\u0647 \u06A9\u067E\u06CC \u0634\u062F");
      } catch (_) {
        toast("\u0634\u0645\u0627\u0631\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u0648 \u06A9\u067E\u06CC \u06A9\u0646\u06CC\u062F");
      }
    } else if (a === "visitToday") {
      await save(id, __spreadValues({ lastVisit: today() }, c.status === "new" || !c.status ? { status: "visited" } : {}));
      toast("\u0648\u06CC\u0632\u06CC\u062A \u0627\u0645\u0631\u0648\u0632 \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "plus7") {
      const s = addDays(7);
      await save(id, { followUp: s });
      toast("\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0631\u0627\u06CC " + fa(s));
      render();
    } else if (a === "setDate") {
      const iso = addDays(Number(t.dataset.off));
      await save(id, __spreadValues({ [t.dataset.field]: iso }, t.dataset.field === "lastVisit" && (c.status === "new" || !c.status) ? { status: "visited" } : {}));
      render();
    } else if (a === "delDate") {
      const g = t.parentElement;
      g.querySelectorAll(".chip2").forEach((b) => b.setAttribute("aria-pressed", b === t));
      t.closest(".fld").querySelector(".jwrap").hidden = t.dataset.off !== "x";
    } else if (a === "toggleAdd") {
      state.addDel.has(id) ? state.addDel.delete(id) : state.addDel.add(id);
      render();
    } else if (a === "toggleJp") {
      const w = t.closest(".fld").querySelector(".jw2");
      w.hidden = !w.hidden;
      t.setAttribute("aria-pressed", !w.hidden);
    } else if (a === "toggleDate") {
      const w = t.closest(".fld").querySelector(".jwrap");
      w.hidden = !w.hidden;
      t.textContent = w.hidden ? "\u062A\u063A\u06CC\u06CC\u0631 \u062A\u0627\u0631\u06CC\u062E" : "\u0627\u0645\u0631\u0648\u0632";
    } else if (a === "clearDate") {
      await save(id, { [t.dataset.field]: "" });
      render();
    } else if (a === "addDel") {
      const f = t.closest(".dform"), v = (k) => f.querySelector(`[data-d="${k}"]`).value;
      const kind = f.querySelector('.kbtn[aria-pressed="true"]').dataset.kind;
      const qty = Number(v("qty"));
      if (!(qty > 0)) {
        toast("\u062A\u0639\u062F\u0627\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      let product = v("product");
      if (product === "\u0633\u0627\u06CC\u0631") {
        product = v("custom").trim();
        if (!product) {
          toast("\u0627\u0633\u0645 \u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F");
          return;
        }
      }
      const jw = f.querySelector(".jwrap");
      const pc = f.querySelector('.chip2[data-off][aria-pressed="true"]');
      const date = (jw.hidden ? pc ? addDays(Number(pc.dataset.off)) : "" : readJ(f.querySelector(".jp"))) || today();
      const d = { id: String(Date.now()), kind, product, qty, unit: v("unit"), date };
      const bt = v("batch").trim();
      if (bt) d.batch = bt;
      if (kind !== "sample") {
        const dp = f.querySelector('[data-days][aria-pressed="true"]');
        const days = dp ? Number(dp.dataset.days) : 0;
        d.due = addTo(date, days);
        if (kind === "sale") {
          const am = Number(v("amount"));
          if (am > 0) d.amount = am;
          d.payments = [];
        } else {
          d.settled = false;
          d.payments = [];
        }
      }
      d.checks = [];
      const patch = { deliveries: [...dels(c), d] };
      if (d.kind === "sale" && c.status !== "ordered") patch.status = "ordered";
      else if ((d.kind === "sample" || d.kind === "consign") && (c.status === "new" || !c.status)) patch.status = "sample";
      if (!c.lastVisit) patch.lastVisit = date;
      await save(id, patch);
      state.addDel.delete(id);
      toast("\u062A\u062D\u0648\u06CC\u0644 \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "miniT") {
      const key = t.dataset.did + ":" + t.dataset.m;
      state.mini.has(key) ? state.mini.delete(key) : state.mini.add(key);
      render();
    } else if (a === "addPay") {
      const box = t.closest(".mini"), did = t.dataset.did, g = (n) => box.querySelector(`[data-m="${n}"]`), am = Number(g("amount").value);
      if (!(am > 0)) {
        toast("\u0645\u0628\u0644\u063A \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      const tot = g("total") ? Number(g("total").value) : 0;
      const d0 = dels(c).find((x) => x.id === did);
      if (!amt(d0) && !(tot > 0)) {
        toast("\u0645\u0628\u0644\u063A \u06A9\u0644 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      await save(id, { deliveries: updD(c, did, (x) => __spreadProps(__spreadValues(__spreadValues({}, x), tot > 0 ? { amount: tot } : {}), { payments: [...x.payments || [], { id: String(Date.now()), amount: am, date: today() }] })) });
      state.mini.delete(did + ":pay");
      toast("\u067E\u0631\u062F\u0627\u062E\u062A \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "doSet") {
      const box = t.closest(".mini"), did = t.dataset.did, g = (n) => box.querySelector(`[data-m="${n}"]`), sold = Number(g("sold").value), tot = Number(g("total").value), days = Number(g("days").value);
      if (!(tot >= 0) || g("total").value === "" || g("sold").value === "") {
        toast("\u062A\u0639\u062F\u0627\u062F \u0641\u0631\u0648\u0634\u200C\u0631\u0641\u062A\u0647 \u0648 \u0645\u0628\u0644\u063A \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      const patch = { deliveries: updD(c, did, (x) => __spreadProps(__spreadValues({}, x), { settled: true, soldQty: sold, amount: tot, due: addTo(today(), days), payments: x.payments || [] })) };
      if (sold > 0 && c.status !== "ordered") patch.status = "ordered";
      await save(id, patch);
      state.mini.delete(did + ":set");
      toast("\u062A\u0633\u0648\u06CC\u0647\u200C\u06CC \u0627\u0645\u0627\u0646\u06CC \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "dlKind") {
      const f = state.dform[id];
      f.kind = t.dataset.k;
      f.days = 0;
      f.pay = "cash";
      render();
    } else if (a === "dlPay") {
      const f = state.dform[id];
      f.pay = t.dataset.p;
      f.days = 30;
      render();
    } else if (a === "dlClear") {
      state.dform[id] = { kind: "consign", lines: [], days: 0, off: 0, other: false };
      render();
    } else if (a === "toOrder") {
      state.orderCid = t.dataset.oc;
      state.lastOrder = null;
      state.tab = "order";
      render();
      window.scrollTo(0, 0);
    } else if (a === "dlDays") {
      state.dform[id].days = Number(t.dataset.n);
      render();
    } else if (a === "dlOff") {
      const f = state.dform[id];
      f.off = Number(t.dataset.n);
      f.other = false;
      render();
    } else if (a === "dlOther") {
      const f = state.dform[id];
      f.other = !f.other;
      render();
    } else if (a === "dlStep") {
      const q = t.closest(".dlform").querySelector('[data-dl="qty"]');
      q.value = Math.max(1, (Number(q.value) || 0) + Number(t.dataset.s));
    } else if (a === "dlQ") {
      const q = t.closest(".dlform").querySelector('[data-dl="qty"]');
      q.value = t.dataset.n;
    } else if (a === "dlDelLine") {
      state.dform[id].lines.splice(Number(t.dataset.i), 1);
      render();
    } else if (a === "dlAdd") {
      const f = state.dform[id], box = t.closest(".dlform"), g = (n) => box.querySelector(`[data-dl="${n}"]`);
      const qty = Number(g("qty").value);
      if (!(qty > 0)) {
        toast("\u062A\u0639\u062F\u0627\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      const ti = Number(g("type").value), pi = Number(g("pack").value), pk = DP[pi];
      f.lines.push({ type: DT[ti][0], ik: pk.ik, product: DT[ti][1], packName: pk.n, unit: pk.unit, kg: pk.kg, qty, price: g("price") ? Number(g("price").value) || 0 : 0, batch: g("batch").value.trim() });
      ["qty", "batch"].forEach((n) => g(n).value = "");
      render();
    } else if (a === "dlSave") {
      const f = state.dform[id], box = t.closest(".dlform");
      if (!f.lines.length) {
        toast("\u062D\u062F\u0627\u0642\u0644 \u06CC\u06A9 \u0642\u0644\u0645 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F");
        return;
      }
      let date = f.other ? readJ(box.querySelector(".jp")) : addDays(f.off);
      if (!date) date = today();
      const inv = box.querySelector('[data-dl="inv"]').value.trim(), gid = String(Date.now()), kind = f.kind;
      const isCheck = kind === "sale" && f.pay === "check";
      const nd = f.lines.map((l, i) => {
        const d = { id: gid + "-" + i, gid, kind, product: l.product, packName: l.packName, unit: l.unit, kg: l.kg, qty: l.qty, date, checks: [], payments: [], tk: l.type, pk: l.ik };
        if (kind === "sale") d.pay = isCheck ? "check" : "cash";
        if (l.batch) d.batch = l.batch;
        if (inv) d.invoiceNo = inv;
        if (kind !== "sample") {
          d.unitPrice = l.price;
          if (kind === "consign" ? f.days > 0 : isCheck) d.due = addTo(date, f.days || 30);
          if (kind === "sale") d.amount = l.price * l.qty;
          else {
            d.settled = false;
            d.plannedAmount = l.price * l.qty;
          }
        }
        return d;
      });
      const patch = { deliveries: [...dels(c), ...nd] };
      if (kind === "sale" && c.status !== "ordered") patch.status = "ordered";
      else if ((kind === "sample" || kind === "consign" || kind === "proforma") && ["new", "called", "proforma", void 0, ""].includes(c.status)) patch.status = kind === "consign" ? "ordered" : kind === "proforma" ? "proforma" : "sample";
      if (!c.lastVisit) patch.lastVisit = date;
      box.querySelectorAll("[data-dl]").forEach((e2) => {
        if (e2.dataset.dl !== "price") e2.value = "";
      });
      await save(id, patch);
      state.dform[id] = { kind: "consign", lines: [], days: 0, off: 0, other: false };
      state.lastOrder = { cid: id, name: c.name, gid };
      toast("\u0633\u0641\u0627\u0631\u0634 \u062B\u0628\u062A \u0634\u062F");
      render();
      window.scrollTo(0, 0);
    } else if (a === "gMini") {
      const gk = t.closest("[data-gk]").dataset.gk, key = gk + ":" + t.dataset.m;
      state.mini.has(key) ? state.mini.delete(key) : state.mini.add(key);
      render();
    } else if (a === "gDone") {
      const ids = t.dataset.dids.split(",");
      await save(id, { deliveries: dels(c).map((x) => ids.includes(x.id) ? __spreadProps(__spreadValues({}, x), { checks: [...x.checks || [], { date: today(), note: "" }] }) : x) });
      toast("\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "gDel") {
      if (t.dataset.sure !== "1") {
        t.dataset.sure = "1";
        t.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u062F\u061F \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646";
        return;
      }
      const ids = t.dataset.dids.split(",");
      await save(id, { deliveries: dels(c).filter((x) => !ids.includes(x.id)) });
      render();
    } else if (a === "gDelPay") {
      await save(id, { deliveries: updD(c, t.dataset.did, (x) => __spreadProps(__spreadValues({}, x), { payments: (x.payments || []).filter((p) => p.id !== t.dataset.pid) })) });
      render();
    } else if (a === "gPay") {
      const gk0 = t.closest("[data-gk]").dataset.gk, box = t.closest(".mini"), ids = t.dataset.dids.split(","), am0 = Number(box.querySelector('[data-g="amount"]').value);
      if (!(am0 > 0)) {
        toast("\u0645\u0628\u0644\u063A \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      const mb = box.querySelector('[data-gm][aria-pressed="true"]'), method = mb ? mb.dataset.gm : "cash";
      let left = am0;
      const ds = dels(c).map((x) => {
        if (!ids.includes(x.id) || left <= 0) return x;
        const r = rem(x), put = Math.min(left, r > 0 ? r : left);
        left -= put;
        return put > 0 ? __spreadProps(__spreadValues({}, x), { payments: [...x.payments || [], { id: String(Date.now()) + x.id, amount: put, date: today(), method }] }) : x;
      });
      if (left > 0) {
        const i = ds.findIndex((x) => ids.includes(x.id));
        ds[i] = __spreadProps(__spreadValues({}, ds[i]), { payments: [...ds[i].payments || [], { id: String(Date.now()) + "x", amount: left, date: today(), method }] });
      }
      await save(id, { deliveries: ds });
      state.mini.clear();
      state.mini.add(gk0 + ":open");
      toast("\u067E\u0631\u062F\u0627\u062E\u062A \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "gSet") {
      const gk0 = t.closest("[data-gk]").dataset.gk, box = t.closest(".mini"), ids = t.dataset.dids.split(","), days = Number(box.querySelector('[data-g="days"]').value);
      const sold = {};
      let calc = 0;
      box.querySelectorAll('[data-g="sold"]').forEach((i) => {
        const q = Math.max(0, Number(i.value) || 0);
        sold[i.dataset.did] = q;
        calc += q * Number(i.dataset.up);
      });
      const tot = Number(box.querySelector('[data-g="total"]').value);
      if (!(tot >= 0)) {
        toast("\u0645\u0628\u0644\u063A \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      const k = calc > 0 ? tot / calc : 0, anyS = Object.values(sold).some((q) => q > 0);
      const ds = dels(c).map((x) => ids.includes(x.id) ? __spreadProps(__spreadValues({}, x), { settled: true, soldQty: sold[x.id] || 0, amount: Math.round((sold[x.id] || 0) * unitP(x) * k), due: addTo(today(), days), payments: x.payments || [] }) : x);
      const patch = { deliveries: ds };
      if (anyS && c.status !== "ordered") patch.status = "ordered";
      await save(id, patch);
      state.mini.clear();
      state.mini.add(gk0 + ":open");
      toast("\u062A\u0633\u0648\u06CC\u0647\u200C\u06CC \u0627\u0645\u0627\u0646\u06CC \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "regReq") {
      state.fuCenter = t.dataset.rc;
      state.tab = "today";
      state.showForm = "fuNew";
      render();
      window.scrollTo(0, 0);
    } else if (a === "newFu") {
      state.fuCenter = "";
      state.showForm = "fuNew";
      render();
    } else if (a === "fuOpen") {
      state.fuOpen = state.fuOpen === t.dataset.key ? "" : t.dataset.key;
      render();
    } else if (a === "fuOff" || a === "fuOther") {
      const box = t.closest("[data-fk]"), k = box.dataset.fk, F = state.fuF[k];
      fuKeep(box);
      if (a === "fuOff") {
        F.off = t.dataset.n;
        F.other = false;
      } else F.other = !F.other;
      render();
    } else if (a === "fuSave") {
      const key = t.dataset.key, it = fuItems().find((x) => x.key === key);
      if (!it) {
        toast("\u0645\u0648\u0631\u062F \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F");
        return;
      }
      const box = t.closest(".fupanel"), F = state.fuF[key] || {};
      const res = box.querySelector('[data-fu="res"]').value;
      if (!res) {
        toast("\u0646\u062A\u06CC\u062C\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646");
        return;
      }
      const slot = box.querySelector('[data-fu="slot"]').value, note = box.querySelector('[data-fu="note"]').value.trim();
      let next = "";
      if (F.other) next = readJ(box.querySelector(".jp")) || "";
      else if (F.off) next = addDays(Number(F.off));
      const log = { date: today(), res, note, next, slot };
      const sold = {};
      box.querySelectorAll("[data-fs]").forEach((x) => {
        if (x.value !== "") sold[x.dataset.fs] = Math.min(Number(x.value) || 0, Number(x.max) || 1e9);
      });
      if (Object.keys(sold).length) log.sold = sold;
      if (it.kind === "order") {
        const oc = getC(it.cid), ids = it.G.ls.map((d) => d.id);
        await save(oc.id, { deliveries: dels(oc).map((x) => ids.includes(x.id) ? __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, x), { checks: [...x.checks || [], log] }), sold[x.id] !== void 0 ? { soldSoFar: sold[x.id], soldAt: today() } : {}), { next, slot, closed: res === "\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC" || res === "\u0633\u0641\u0627\u0631\u0634 \u0642\u0637\u0639\u06CC \u0634\u062F" ? true : x.closed || false }) : x) });
      } else if (it.kind === "req") {
        const r = it.r;
        r.log = [...r.log || [], log];
        r.next = next;
        r.handled = !next;
        try {
          db && await db.collection("requests").doc(r.id).update({ log: r.log, next, handled: r.handled });
        } catch (_) {
          toast("\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F");
        }
      } else {
        const cc = it.c, patch = { log: [...cc.log || [], log], followUp: next };
        if (res === "\u0648\u06CC\u0632\u06CC\u062A \u0634\u062F") {
          patch.status = "visited";
          patch.lastVisit = today();
        } else if (res === "\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC") patch.status = "declined";
        else if (["\u062A\u0645\u0627\u0633 \u06AF\u0631\u0641\u062A\u0645\u060C \u062C\u0648\u0627\u0628 \u062F\u0627\u062F", "\u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F"].includes(res) && (cc.status || "new") === "new") patch.status = "called";
        await save(cc.id, patch);
      }
      delete state.fuF[key];
      state.fuOpen = "";
      if (res === "\u0633\u0641\u0627\u0631\u0634 \u0642\u0637\u0639\u06CC \u0634\u062F") {
        if (it.kind === "center") await save(it.cid, { status: "ordered" });
        state.orderCid = it.cid;
        state.tab = "order";
        toast("\u0633\u0641\u0627\u0631\u0634 \u0631\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u062B\u0628\u062A \u06A9\u0646");
        render();
        window.scrollTo(0, 0);
        return;
      }
      toast("\u2713 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F");
      state.fuOpen = "";
      render();
      window.scrollTo(0, 0);
    } else if (a === "fuDone" || a === "fuEvery") {
      const ids = t.dataset.dids.split(",");
      if (a === "fuDone") {
        const note = (t.closest(".frow").querySelector("[data-fn]").value || "").trim();
        await save(id, { deliveries: dels(c).map((x) => ids.includes(x.id) ? __spreadProps(__spreadValues({}, x), { checks: [...x.checks || [], { date: today(), note }] }) : x) });
        toast("\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u062B\u0628\u062A \u0634\u062F\u060C \u0628\u0639\u062F\u06CC " + (Number((dels(c).find((x) => x.id === ids[0]) || {}).every) === 14 ? "\u062F\u0648 \u0647\u0641\u062A\u0647" : "\u06CC\u06A9 \u0647\u0641\u062A\u0647") + " \u062F\u06CC\u06AF\u0631");
      } else {
        await save(id, { deliveries: dels(c).map((x) => ids.includes(x.id) ? __spreadProps(__spreadValues({}, x), { every: Number(t.dataset.n) }) : x) });
      }
      render();
    } else if (a === "addChk") {
      const box = t.closest(".mini"), did = t.dataset.did, note = box.querySelector('[data-m="note"]').value.trim();
      await save(id, { deliveries: updD(c, did, (x) => __spreadProps(__spreadValues({}, x), { checks: [...x.checks || [], { date: today(), note }] })) });
      state.mini.delete(did + ":chk");
      toast("\u0633\u0631\u06A9\u0634\u06CC \u062B\u0628\u062A \u0634\u062F");
      render();
    } else if (a === "delDel") {
      if (t.dataset.sure !== "1") {
        t.dataset.sure = "1";
        t.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u062F\u061F";
        return;
      }
      await save(id, { deliveries: dels(c).filter((d) => d.id !== t.dataset.did) });
      render();
    } else if (a === "delPay") {
      if (t.dataset.sure !== "1") {
        t.dataset.sure = "1";
        t.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u062F\u061F";
        return;
      }
      await save(id, { deliveries: updD(c, t.dataset.did, (x) => __spreadProps(__spreadValues({}, x), { payments: (x.payments || []).filter((p) => p.id !== t.dataset.pid) })) });
      toast("\u067E\u0631\u062F\u0627\u062E\u062A \u062D\u0630\u0641 \u0634\u062F");
      render();
    } else if (a === "doEdit") {
      const box = t.closest(".mini"), did = t.dataset.did, g = (n) => box.querySelector(`[data-m="${n}"]`), qty = Number(g("qty").value);
      if (!(qty > 0)) {
        toast("\u062A\u0639\u062F\u0627\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      await save(id, { deliveries: updD(c, did, (x) => {
        const y = __spreadProps(__spreadValues({}, x), { qty, unit: g("unit").value, batch: g("batch").value.trim() });
        if (g("amount")) y.amount = Number(g("amount").value) || 0;
        if (g("days") && g("days").value !== "") y.due = addTo(x.date, Number(g("days").value));
        return y;
      }) });
      state.mini.delete(did + ":edit");
      toast("\u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F");
      render();
    } else if (a === "exportDels") {
      exportDels();
    } else if (a === "delClinic") {
      if (t.dataset.sure !== "1") {
        t.dataset.sure = "1";
        t.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u062F\u061F \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646\u06CC\u062F";
        return;
      }
      state.clinics = state.clinics.filter((x) => x.id !== id);
      try {
        db && await db.collection("clinics").doc(id).delete();
      } catch (_) {
        toast("\u062D\u0630\u0641 \u0646\u0634\u062F");
      }
      render();
    } else if (a === "toggleReq") {
      const rid = t.closest("[data-rid]").dataset.rid;
      const r = state.requests.find((x) => x.id === rid);
      r.handled = !r.handled;
      try {
        db && await db.collection("requests").doc(rid).update({ handled: r.handled });
      } catch (_) {
        toast("\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F");
      }
      render();
    } else if (a === "delReq") {
      const rid = t.closest("[data-rid]").dataset.rid;
      if (t.dataset.sure !== "1") {
        t.dataset.sure = "1";
        t.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u062F\u061F";
        return;
      }
      state.requests = state.requests.filter((x) => x.id !== rid);
      try {
        db && await db.collection("requests").doc(rid).delete();
      } catch (_) {
        toast("\u062D\u0630\u0641 \u0646\u0634\u062F");
      }
      render();
    } else if (a === "openCard") {
      const cid = id;
      state.tab = "clinics";
      state.seg = "all";
      state.filter = "all";
      state.q = "";
      state.district = "all";
      state.grp = { new: true, vis: true };
      state.open.add(cid);
      window.scrollTo(0, 0);
      render();
      const el = document.querySelector('[data-id="' + cid + '"]');
      if (el) el.scrollIntoView({ block: "start" });
    } else if (a === "catBack") {
      state.cat = "";
      render();
    } else if (a === "export") {
      exportCsv();
    }
  });
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.classList) return;
    if (d.classList.contains("card") && d.dataset.id) {
      d.open ? state.open.add(d.dataset.id) : state.open.delete(d.dataset.id);
    } else if (d.dataset.sub) {
      const k = idOf(d) + ":" + d.dataset.sub;
      d.open ? state.sub.add(k) : state.sub.delete(k);
    } else if (d.dataset.grp) {
      state.grp[d.dataset.grp] = d.open;
    }
  }, true);
  function markFilled(el) {
    if (!el.matches("[data-f],[data-d],[data-jp]")) return;
    const empty = el.value === "" || el.dataset.f === "status" && el.value === "new";
    el.classList.toggle("filled", !empty);
  }
  document.addEventListener("change", async (e) => {
    const el = e.target;
    if (el.id === "dist") {
      state.district = el.value;
      render();
      return;
    }
    markFilled(el);
    if (el.dataset.d === "product") {
      const w = el.closest(".dform").querySelector(".cwrap");
      w.hidden = el.value !== "\u0633\u0627\u06CC\u0631";
    }
    if (el.hasAttribute("data-jp")) {
      const g = el.closest(".jp");
      if (!g.dataset.save) return;
      const iso = readJ(g);
      if (iso === null) return;
      const id = idOf(el);
      if (id) {
        await save(id, { [g.dataset.save]: iso });
        render();
      }
      return;
    }
    if (el.dataset.f) {
      const id = idOf(el);
      if (!id) return;
      const v = el.value;
      await save(id, { [el.dataset.f]: v });
      if (["status", "name", "district"].includes(el.dataset.f)) render();
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "q") {
      state.q = e.target.value.trim();
      render();
      return;
    }
    if (e.target.id === "pq") {
      state.pq = e.target.value.trim();
      render();
      return;
    }
    markFilled(e.target);
  });
  document.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (e.target.id === "clinicForm") {
      const g = (i) => document.getElementById(i).value.trim();
      const doc = { name: g("f-name"), district: g("f-dist"), phone: g("f-phone"), address: g("f-addr"), manager: g("f-mgr"), status: "new", order: Date.now(), confidence: "\u062B\u0628\u062A \u062F\u0633\u062A\u06CC", deliveries: [] };
      if (!doc.name) return;
      if (state.editCid) {
        const p = { name: doc.name, district: doc.district, phone: doc.phone, address: doc.address, manager: doc.manager };
        await save(state.editCid, p);
        state.editCid = "";
        state.showForm = null;
        toast("\u2713 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0645\u0631\u06A9\u0632 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F");
        render();
        return;
      }
      try {
        if (db) {
          await db.collection("clinics").add(doc);
        } else {
          state.clinics.push(__spreadValues({ id: "t" + Date.now() }, doc));
        }
        state.showForm = null;
        toast("\u06A9\u0644\u06CC\u0646\u06CC\u06A9 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F");
        render();
      } catch (err) {
        toast("\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F");
      }
    } else if (e.target.id === "reqForm") {
      const cid = document.getElementById("r-center").value, cc = getC(cid);
      const doc = { clinicId: cid || "", name: document.getElementById("r-name").value.trim() || (cc ? cc.name : ""), type: document.getElementById("r-type").value, contact: document.getElementById("r-contact").value.trim(), note: document.getElementById("r-note").value.trim(), source: "manual", handled: false, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
      if (!doc.name) return;
      try {
        let made = false;
        if (!doc.clinicId) {
          const ex = state.clinics.find((x) => x.name.trim() === doc.name);
          if (ex) doc.clinicId = ex.id;
          else {
            const cd = { name: doc.name, district: "", phone: doc.contact, address: "", manager: "", status: "new", order: Date.now(), confidence: "\u062B\u0628\u062A \u0627\u0632 \u062F\u0631\u062E\u0648\u0627\u0633\u062A", deliveries: [] };
            made = true;
            if (db) {
              const ref = await db.collection("clinics").add(cd);
              doc.clinicId = ref.id;
            } else {
              const id = "t" + Date.now();
              state.clinics.push(__spreadValues({ id }, cd));
              doc.clinicId = id;
            }
          }
        }
        if (db) {
          await db.collection("requests").add(doc);
        } else {
          state.requests.unshift(__spreadValues({ id: "t" + Date.now() }, doc));
        }
        state.showForm = null;
        state.reqCenter = "";
        toast(made ? "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062B\u0628\u062A \u0634\u062F \u0648 \u0645\u0631\u06A9\u0632 \u0628\u0647 \u0644\u06CC\u0633\u062A \u0645\u0631\u0627\u06A9\u0632 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F" : "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062B\u0628\u062A \u0634\u062F");
        render();
      } catch (err) {
        toast("\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F");
      }
    }
  });
  async function exportCsv() {
    const head = ["\u0646\u0627\u0645", "\u0645\u0646\u0637\u0642\u0647", "\u0622\u062F\u0631\u0633", "\u062A\u0644\u0641\u0646", "\u0645\u062F\u06CC\u0631", "\u0648\u0636\u0639\u06CC\u062A", "\u062A\u0627\u0631\u06CC\u062E \u0648\u06CC\u0632\u06CC\u062A", "\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC", "\u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627", "\u06CC\u0627\u062F\u062F\u0627\u0634\u062A"];
    const q = (v) => '"' + String(v != null ? v : "").replace(/"/g, '""') + '"';
    const rows = state.clinics.map((c) => [c.name, c.district, c.address, c.phone, c.manager, STATUS[c.status] || "", fa(c.lastVisit), fa(c.followUp), dels(c).map((d) => dLabel(d) + " (" + fa(d.date) + ")").join(" | "), c.notes].map(q).join(","));
    const csv = "\uFEFF" + [head.map(q).join(","), ...rows].join("\n");
    if (!dl) {
      toast("\u062E\u0631\u0648\u062C\u06CC \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0645\u0627\u06CC\u0634 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A");
      return;
    }
    try {
      await dl.save({ filename: "narenia-clinics.csv", data: csv });
      toast("\u0641\u0627\u06CC\u0644 \u0622\u0645\u0627\u062F\u0647 \u0634\u062F");
    } catch (err) {
      toast("\u0630\u062E\u06CC\u0631\u0647\u200C\u06CC \u0641\u0627\u06CC\u0644 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F");
    }
  }
  async function exportDels() {
    const head = ["\u0645\u0631\u06A9\u0632", "\u0645\u0646\u0637\u0642\u0647", "\u062A\u0627\u0631\u06CC\u062E \u062A\u062D\u0648\u06CC\u0644", "\u0646\u0648\u0639", "\u0645\u062D\u0635\u0648\u0644", "\u062A\u0639\u062F\u0627\u062F", "\u0648\u0627\u062D\u062F", "\u0634\u0645\u0627\u0631\u0647 \u0628\u0686", "\u0645\u0628\u0644\u063A \u06A9\u0644 (\u062A\u0648\u0645\u0627\u0646)", "\u062F\u0631\u06CC\u0627\u0641\u062A\u06CC (\u062A\u0648\u0645\u0627\u0646)", "\u0645\u0627\u0646\u062F\u0647 (\u062A\u0648\u0645\u0627\u0646)", "\u0633\u0631\u0631\u0633\u06CC\u062F", "\u0648\u0636\u0639\u06CC\u062A \u067E\u0631\u062F\u0627\u062E\u062A", "\u0633\u0631\u06A9\u0634\u06CC\u200C\u0647\u0627"];
    const q = (v) => '"' + String(v != null ? v : "").replace(/"/g, '""') + '"';
    const rows = [];
    state.clinics.forEach((c) => dels(c).slice().sort((a, b) => String(a.date).localeCompare(String(b.date))).forEach((d) => {
      const m = isMoney(d);
      const stt = d.kind === "sample" ? "" : d.kind === "consign" && !d.settled ? "\u0627\u0645\u0627\u0646\u06CC \u062A\u0633\u0648\u06CC\u0647\u200C\u0646\u0634\u062F\u0647" : !amt(d) ? "\u0645\u0628\u0644\u063A \u062B\u0628\u062A \u0646\u0634\u062F\u0647" : rem(d) > 0 ? d.due && d.due < today() ? "\u0633\u0631\u0631\u0633\u06CC\u062F\u06AF\u0630\u0634\u062A\u0647" : "\u0645\u0627\u0646\u062F\u0647" : "\u062A\u0633\u0648\u06CC\u0647 \u0634\u062F";
      rows.push([c.name, c.district, fa(d.date), KIND[d.kind], d.product, d.qty, d.unit, d.batch || "", m ? amt(d) : "", m ? paid(d) : "", m ? rem(d) : "", d.due ? fa(d.due) : "", stt, (d.checks || []).map((x) => fa(x.date) + ": " + (x.note || "")).join(" | ")].map(q).join(","));
    }));
    if (!rows.length) {
      toast("\u0647\u0646\u0648\u0632 \u062A\u062D\u0648\u06CC\u0644\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647");
      return;
    }
    const csv = "\uFEFF" + [head.map(q).join(","), ...rows].join("\n");
    if (!dl) {
      toast("\u062E\u0631\u0648\u062C\u06CC \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0645\u0627\u06CC\u0634 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A");
      return;
    }
    try {
      await dl.save({ filename: "narenia-deliveries.csv", data: csv });
      toast("\u0641\u0627\u06CC\u0644 \u0622\u0645\u0627\u062F\u0647 \u0634\u062F");
    } catch (err) {
      toast("\u0630\u062E\u06CC\u0631\u0647\u200C\u06CC \u0641\u0627\u06CC\u0644 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F");
    }
  }
  const mKey = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    const [jy, jm] = g2j(y, m, d);
    return jy * 100 + jm;
  };
  const mName = (k) => JM[k % 100 - 1] + " " + faNum(Math.floor(k / 100));
  function viewRep() {
    if (!state.loaded) return '<div class="empty">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>';
    const keys = /* @__PURE__ */ new Set([mKey(today())]);
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      if (d.date) keys.add(mKey(d.date));
      (d.payments || []).forEach((p) => p.date && keys.add(mKey(p.date)));
    }));
    const list = [...keys].sort((a, b) => b - a).slice(0, 8);
    const act = /* @__PURE__ */ new Set();
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      if (d.date) act.add(mKey(d.date));
      (d.payments || []).forEach((p) => p.date && act.add(mKey(p.date)));
    }));
    const sel = list.includes(Number(state.rm)) ? Number(state.rm) : list.find((k) => act.has(k)) || list[0];
    const cnt = { sample: 0, sale: 0, consign: 0 }, prod = {};
    let sales = 0, got = 0, n = 0, centers = /* @__PURE__ */ new Set();
    state.clinics.forEach((c) => dels(c).forEach((d) => {
      if (d.date && mKey(d.date) === sel) {
        cnt[d.kind] = (cnt[d.kind] || 0) + 1;
        const k = d.kind + "|" + d.product + "|" + d.unit;
        prod[k] = (prod[k] || 0) + Number(d.qty || 0);
        sales += amt(d);
        n++;
        centers.add(c.id);
      }
      (d.payments || []).forEach((p) => {
        if (p.date && mKey(p.date) === sel) got += Number(p.amount || 0);
      });
    }));
    let h = `<div class="chips" style="margin:6px 0 10px">${list.map((k) => `<button class="chip2" data-rm="${k}" aria-pressed="${k === sel}">${mName(k)}</button>`).join("")}</div>`;
    h += `<div class="kpis"><div class="kpi"><b>${fmt(sales)}</b><span>\u0641\u0631\u0648\u0634 (\u062A\u0648\u0645\u0627\u0646)</span></div><div class="kpi"><b>${fmt(got)}</b><span>\u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0645\u0627\u0647</span></div><div class="kpi"><b>${faNum(n)}</b><span>\u062A\u062D\u0648\u06CC\u0644 (${faNum(centers.size)} \u0645\u0631\u06A9\u0632)</span></div></div>`;
    h += `<div class="xcard"><h2>\u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627\u06CC ${mName(sel)}</h2><div class="mline">\u0646\u0645\u0648\u0646\u0647: ${faNum(cnt.sample || 0)}\u060C \u0641\u0631\u0648\u0634: ${faNum(cnt.sale || 0)}\u060C \u0627\u0645\u0627\u0646\u06CC: ${faNum(cnt.consign || 0)}</div>`;
    h += Object.keys(prod).length ? '<div class="totals" style="margin-top:8px">' + Object.entries(prod).map(([k, q]) => {
      const [kind, p, u] = k.split("|");
      return `<div class="tot"><b>${faNum(q)}</b> ${esc(u)}<span>${KIND[kind]} ${esc(p)}</span></div>`;
    }).join("") + "</div>" : '<div class="empty" style="margin-top:8px">\u062F\u0631 \u0627\u06CC\u0646 \u0645\u0627\u0647 \u062A\u062D\u0648\u06CC\u0644\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>';
    h += '</div><div class="mline" style="margin:8px 4px">\u0641\u0631\u0648\u0634 \u0628\u0631 \u0627\u0633\u0627\u0633 \u062A\u0627\u0631\u06CC\u062E \u062A\u062D\u0648\u06CC\u0644 \u0648 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0628\u0631 \u0627\u0633\u0627\u0633 \u062A\u0627\u0631\u06CC\u062E \u067E\u0631\u062F\u0627\u062E\u062A \u062D\u0633\u0627\u0628 \u0634\u062F\u0647 \u0627\u0633\u062A.</div>';
    h += '<div class="exp"><button class="btn" data-act="exportDels">\u062F\u0627\u0646\u0644\u0648\u062F \u0647\u0645\u0647\u200C\u06CC \u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627 (\u0627\u06A9\u0633\u0644)</button></div>';
    return h;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-gm]");
    if (b) {
      b.parentElement.querySelectorAll("[data-gm]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.dataset || !/^(type|pack)$/.test(el.dataset.dl || "")) return;
    const box = el.closest(".dlform"), p = box.querySelector('[data-dl="price"]');
    if (p) p.value = dlPrice(Number(box.querySelector('[data-dl="type"]').value), Number(box.querySelector('[data-dl="pack"]').value));
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.dataset) return;
    if (el.dataset.ocenter !== void 0) {
      state.orderCid = el.value;
      state.lastOrder = null;
      render();
      return;
    }
    if (el.dataset.fu) {
      const box = el.closest("[data-fk]");
      if (box) fuKeep(box);
    }
  });
  document.addEventListener("submit", async (e) => {
    if (e.target.id !== "fuNewForm") return;
    e.preventDefault();
    const cc = getC(document.getElementById("n-center").value);
    if (!cc) {
      toast("\u0645\u0631\u06A9\u0632 \u0631\u0627 \u0627\u0632 \u0644\u06CC\u0633\u062A \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646");
      return;
    }
    const [kind, val] = document.getElementById("n-type").value.split(":"), note = document.getElementById("n-note").value.trim();
    try {
      if (kind === "req") {
        const doc = { clinicId: cc.id, name: cc.name, type: val, note, contact: cc.phone || "", createdAt: (/* @__PURE__ */ new Date()).toISOString(), handled: false };
        if (db) {
          await db.collection("requests").add(doc);
        } else {
          state.requests.unshift(__spreadValues({ id: "t" + Date.now() }, doc));
        }
        toast("\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062B\u0628\u062A \u0634\u062F");
      } else {
        const patch = { log: [...cc.log || [], { date: today(), res: val, note, next: "" }] };
        if (val === "\u0642\u0637\u0639 \u0647\u0645\u06A9\u0627\u0631\u06CC") patch.status = "declined";
        else if ((cc.status || "new") === "new" && val !== "\u0646\u06CC\u0627\u0632 \u0628\u0647 \u0648\u06CC\u0632\u06CC\u062A") patch.status = "called";
        await save(cc.id, patch);
        toast("\u0646\u062A\u06CC\u062C\u0647\u200C\u06CC \u062A\u0645\u0627\u0633 \u062B\u0628\u062A \u0634\u062F");
      }
      state.showForm = null;
      render();
    } catch (err) {
      toast("\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F");
    }
  });
  async function boot() {
    render();
    try {
      db = await (window.claude && window.claude.use ? window.claude.use("db") : null);
      dl = await (window.claude && window.claude.use ? window.claude.use("downloads") : null);
    } catch (e) {
      db = null;
    }
    if (!db) {
      state.loaded = true;
      render();
      return;
    }
    db.collection("clinics").onSnapshot((s) => {
      state.clinics = s.docs.map((d) => __spreadValues({ id: d.id }, d.data())).sort((a, b) => {
        var _a, _b;
        return ((_a = a.order) != null ? _a : 1e15) - ((_b = b.order) != null ? _b : 1e15);
      });
      state.loaded = true;
      const ae = document.activeElement;
      if (ae && ae.closest && ae.closest(".card") && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return;
      render();
    }, () => {
      state.loaded = true;
      render();
    });
    db.collection("requests").onSnapshot((s) => {
      state.requests = s.docs.map((d) => __spreadValues({ id: d.id }, d.data())).sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
      render();
    }, () => {
    });
  }
  window.__render = render;
  window.__state = state;
  var XTABS = [["home", "\u062E\u0627\u0646\u0647", "view_home"], ["clinics", "\u0645\u0631\u0627\u06A9\u0632", "view_clinics"], ["order", "\u0633\u0641\u0627\u0631\u0634\u0627\u062A", "edit_orders"], ["today", "\u067E\u06CC\u06AF\u06CC\u0631\u06CC", "view_followups"], ["inv", "\u0641\u0627\u06A9\u062A\u0648\u0631", "view_invoices"], ["ledger", "\u062F\u0641\u062A\u0631", "view_ledger"], ["admin", "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646", "manage_users"]];
  window.__tabOk = function(k) {
    var t = XTABS.filter(function(x) {
      return x[0] === k;
    })[0];
    return !t || window.__can(t[2]);
  };
  window.__syncSide = function(active) {
    var s = document.getElementById("side");
    if (!s) return;
    var cur = state.tab;
    s.innerHTML = XTABS.filter(function(t) {
      return window.__can(t[2]);
    }).map(function(t) {
      var on = t[0] === active || t[0] === cur;
      return '<button data-tab="' + t[0] + '" class="sidebtn' + (on ? " on" : "") + '">' + t[1] + "</button>";
    }).join("");
    var tb = document.getElementById("topx");
    if (tb) tb.innerHTML = ["ledger", "admin"].filter(function(k) {
      return window.__tabOk(k);
    }).map(function(k) {
      var t = XTABS.filter(function(x) {
        return x[0] === k;
      })[0];
      return '<button class="tbtn" data-tab="' + k + '">' + t[1] + "</button>";
    }).join("");
  };
  if (!window.__tabOk(state.tab)) {
    var _f = XTABS.filter(function(t) {
      return window.__can(t[2]);
    })[0];
    if (_f) state.tab = _f[0];
  }
  var XL = { rows: null, t: 0, busy: false };
  var XA = { users: null, roles: null, perms: null, edit: null, redit: null, busy: false, msg: "" };
  function xtime(s) {
    var m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)/.exec(String(s || ""));
    if (!m) return esc(s || "");
    return fa(m[1] + "-" + m[2] + "-" + m[3]) + " \xB7 " + faNum(m[4] + ":" + m[5]);
  }
  function xmoney(n) {
    n = Number(n) || 0;
    return faNum(String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u066C"));
  }
  function xLoadLedger() {
    if (XL.busy) return;
    XL.busy = true;
    api("ledger", { limit: 400 }).then(function(r) {
      XL.rows = r.rows;
      XL.t = Date.now();
    }).catch(function(e) {
      XL.rows = XL.rows || [];
      toast(e.message);
    }).then(function() {
      XL.busy = false;
      if (state.tab === "ledger") render();
    });
  }
  function xLedger() {
    if (!XL.rows || Date.now() - XL.t > 6e4) xLoadLedger();
    var rows = XL.rows;
    var h = '<div class="sec"><div class="sh"><span>\u062F\u0641\u062A\u0631 \u0641\u0631\u0648\u0634 \u0648 \u067E\u0631\u062F\u0627\u062E\u062A</span><button class="btn small" data-x="ledgerRefresh">\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC</button></div>';
    if (!rows) return h + '<p class="meta">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</p></div>';
    var sale = 0, pay = 0;
    rows.forEach(function(r) {
      if (r.type === "\u0641\u0631\u0648\u0634") sale += Number(r.amount) || 0;
      else pay += Number(r.amount) || 0;
    });
    h += '<div class="xsum"><div><b>' + xmoney(sale) + "</b><span>\u062C\u0645\u0639 \u0641\u0631\u0648\u0634 \u062B\u0628\u062A\u200C\u0634\u062F\u0647 (\u062A\u0648\u0645\u0627\u0646)</span></div><div><b>" + xmoney(pay) + "</b><span>\u062C\u0645\u0639 \u067E\u0631\u062F\u0627\u062E\u062A\u06CC\u200C\u0647\u0627 (\u062A\u0648\u0645\u0627\u0646)</span></div></div>";
    if (!rows.length) return h + '<p class="meta">\u0647\u0646\u0648\u0632 \u0631\u062F\u06CC\u0641\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</p></div>';
    h += rows.map(function(r) {
      return '<div class="card xled"><div class="row1"><b>' + esc(r.clinic) + '</b><span class="xamt ' + (r.type === "\u0641\u0631\u0648\u0634" ? "sale" : "pay") + '">' + esc(r.type) + " \xB7 " + xmoney(r.amount) + '</span></div><div class="meta">' + esc(r.desc) + (r.method ? " \xB7 " + esc(r.method) : "") + '</div><div class="meta">' + xtime(r.time) + " \xB7 \u062B\u0628\u062A: " + esc(r.by) + "</div></div>";
    }).join("") + "</div>";
    return h;
  }
  function xLoadAdmin() {
    if (XA.busy) return;
    XA.busy = true;
    Promise.all([api("users.list"), api("roles.list")]).then(function(r) {
      XA.users = r[0].users;
      XA.roles = r[1].roles;
      XA.perms = r[1].perms;
    }).catch(function(e) {
      XA.users = XA.users || [];
      XA.roles = XA.roles || [];
      XA.perms = XA.perms || {};
      toast(e.message);
    }).then(function() {
      XA.busy = false;
      if (state.tab === "admin") render();
    });
  }
  function xPermBoxes(prefix, sel) {
    return '<div class="xperms">' + Object.keys(XA.perms).map(function(k) {
      return '<label class="xchk"><input type="checkbox" data-' + prefix + '="' + k + '"' + (sel.indexOf(k) >= 0 ? " checked" : "") + "><span>" + esc(XA.perms[k]) + "</span></label>";
    }).join("") + "</div>";
  }
  function xAdmin() {
    if (!XA.users) {
      xLoadAdmin();
      return '<div class="sec"><p class="meta">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</p></div>';
    }
    var h = '<div class="sec"><div class="sh"><span>\u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span><button class="btn small" data-x="userNew">+ \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F</button></div>';
    h += XA.users.map(function(u) {
      return '<div class="card xuser"><div class="row1"><b>' + esc(u.name) + '</b><span class="meta">' + esc(u.username) + (u.active ? "" : " \xB7 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644") + '</span></div><div class="meta">\u0646\u0642\u0634: ' + esc(u.role || "\u2014") + " \xB7 " + faNum(u.perms.length) + ' \u062F\u0633\u062A\u0631\u0633\u06CC</div><div class="xbtns"><button class="btn small" data-x="userEdit" data-u="' + esc(u.username) + '">\u0648\u06CC\u0631\u0627\u06CC\u0634</button></div></div>';
    }).join("");
    if (XA.edit) {
      var e = XA.edit, isNew = !e.exists;
      h += '<div class="card xform" id="xuf"><h3>' + (isNew ? "\u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F" : "\u0648\u06CC\u0631\u0627\u06CC\u0634 " + esc(e.username)) + '</h3><label>\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC (\u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC)<input id="xu-user" class="ltr" value="' + esc(e.username) + '"' + (isNew ? "" : " disabled") + ' autocapitalize="none" autocomplete="off"></label><label>\u0646\u0627\u0645 \u0646\u0645\u0627\u06CC\u0634\u06CC<input id="xu-name" value="' + esc(e.name) + '"></label><label>\u0646\u0642\u0634<select id="xu-role" data-xc="role"><option value="">\u0633\u0641\u0627\u0631\u0634\u06CC</option>' + XA.roles.map(function(r2) {
        return "<option" + (r2.role === e.role ? " selected" : "") + ">" + esc(r2.role) + "</option>";
      }).join("") + "</select></label><label>" + (isNew ? "\u0631\u0645\u0632 (\u062D\u062F\u0627\u0642\u0644 \u06F8 \u0646\u0648\u06CC\u0633\u0647)" : "\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F (\u062E\u0627\u0644\u06CC = \u0628\u062F\u0648\u0646 \u062A\u063A\u06CC\u06CC\u0631)") + '<input id="xu-pw" type="password" class="ltr" autocomplete="new-password"></label><label class="xchk"><input type="checkbox" id="xu-act"' + (e.active !== false ? " checked" : "") + '><span>\u062D\u0633\u0627\u0628 \u0641\u0639\u0627\u0644 \u0627\u0633\u062A</span></label><div class="meta">\u062F\u0633\u062A\u0631\u0633\u06CC\u200C\u0647\u0627</div>' + xPermBoxes("up", e.perms || []) + '<div class="xbtns"><button class="btn primary" data-x="userSave">\u0630\u062E\u06CC\u0631\u0647</button><button class="btn" data-x="userCancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>' + (isNew ? "" : '<button class="btn danger" data-x="userDel">\u062D\u0630\u0641</button>') + "</div></div>";
    }
    h += '</div><div class="sec"><div class="sh"><span>\u0646\u0642\u0634\u200C\u0647\u0627</span><button class="btn small" data-x="roleNew">+ \u0646\u0642\u0634 \u062C\u062F\u06CC\u062F</button></div>';
    h += XA.roles.map(function(r2) {
      return '<div class="card xuser"><div class="row1"><b>' + esc(r2.role) + '</b><span class="meta">' + faNum(r2.perms.length) + ' \u062F\u0633\u062A\u0631\u0633\u06CC</span></div><div class="meta">' + esc(r2.desc) + '</div><div class="xbtns"><button class="btn small" data-x="roleEdit" data-r="' + esc(r2.role) + '">\u0648\u06CC\u0631\u0627\u06CC\u0634</button></div></div>';
    }).join("");
    if (XA.redit) {
      var r = XA.redit;
      h += '<div class="card xform" id="xrf"><h3>' + (r.exists ? "\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0646\u0642\u0634" : "\u0646\u0642\u0634 \u062C\u062F\u06CC\u062F") + '</h3><label>\u0646\u0627\u0645 \u0646\u0642\u0634<input id="xr-name" value="' + esc(r.role) + '"' + (r.exists ? " disabled" : "") + '></label><label>\u062A\u0648\u0636\u06CC\u062D<input id="xr-desc" value="' + esc(r.desc) + '"></label><div class="meta">\u062F\u0633\u062A\u0631\u0633\u06CC\u200C\u0647\u0627</div>' + xPermBoxes("rp", r.perms || []) + '<div class="xbtns"><button class="btn primary" data-x="roleSave">\u0630\u062E\u06CC\u0631\u0647</button><button class="btn" data-x="roleCancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>' + (r.exists ? '<button class="btn danger" data-x="roleDel">\u062D\u0630\u0641</button>' : "") + "</div></div>";
    }
    h += '</div><div class="sec"><div class="sh"><span>\u0631\u0645\u0632 \u062E\u0648\u062F\u0645</span></div><div class="card xform" id="xpf"><label>\u0631\u0645\u0632 \u0641\u0639\u0644\u06CC<input id="xp-old" type="password" class="ltr" autocomplete="current-password"></label><label>\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F (\u062D\u062F\u0627\u0642\u0644 \u06F8 \u0646\u0648\u06CC\u0633\u0647)<input id="xp-new" type="password" class="ltr" autocomplete="new-password"></label><div class="xbtns"><button class="btn primary" data-x="pwSave">\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632</button></div></div></div>';
    return h;
  }
  window.extTabs = { ledger: xLedger, admin: xAdmin };
  function xChecked(attr) {
    return Array.prototype.slice.call(document.querySelectorAll("[data-" + attr + "]")).filter(function(i) {
      return i.checked;
    }).map(function(i) {
      return i.getAttribute("data-" + attr);
    });
  }
  function xBusy(btn, on) {
    if (btn) {
      btn.disabled = on;
    }
  }
  document.addEventListener("change", function(ev) {
    var t = ev.target;
    if (t.getAttribute && t.getAttribute("data-xc") === "role") {
      var r = (XA.roles || []).filter(function(x) {
        return x.role === t.value;
      })[0];
      if (r) Array.prototype.forEach.call(document.querySelectorAll("[data-up]"), function(i) {
        i.checked = r.perms.indexOf(i.getAttribute("data-up")) >= 0;
      });
    }
  });
  document.addEventListener("click", function(ev) {
    var b = ev.target.closest ? ev.target.closest("[data-x]") : null;
    if (!b) return;
    var a = b.getAttribute("data-x");
    if (a === "ledgerRefresh") {
      XL.t = 0;
      XL.rows = null;
      render();
      return;
    }
    if (a === "userNew") {
      XA.edit = { exists: false, username: "", name: "", role: "\u0647\u0645\u06A9\u0627\u0631", active: true, perms: (XA.roles.filter(function(r) {
        return r.role === "\u0647\u0645\u06A9\u0627\u0631";
      })[0] || { perms: [] }).perms };
      render();
      return;
    }
    if (a === "userEdit") {
      var u = XA.users.filter(function(x) {
        return x.username === b.getAttribute("data-u");
      })[0];
      XA.edit = Object.assign({ exists: true }, cl(u));
      render();
      setTimeout(function() {
        var f = document.getElementById("xuf");
        if (f && f.scrollIntoView) f.scrollIntoView();
      }, 30);
      return;
    }
    if (a === "userCancel") {
      XA.edit = null;
      render();
      return;
    }
    if (a === "userSave") {
      var e = XA.edit, un = (document.getElementById("xu-user").value || "").trim().toLowerCase();
      xBusy(b, true);
      api("users.save", { user: { username: un, name: document.getElementById("xu-name").value.trim(), role: document.getElementById("xu-role").value, active: document.getElementById("xu-act").checked, perms: xChecked("up") }, password: document.getElementById("xu-pw").value }).then(function(r) {
        XA.users = r.users;
        XA.roles = r.roles;
        XA.edit = null;
        toast("\u06A9\u0627\u0631\u0628\u0631 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F");
        render();
      }).catch(function(er) {
        toast(er.message);
        xBusy(b, false);
      });
      return;
    }
    if (a === "userDel") {
      if (b.getAttribute("data-sure") !== "1") {
        b.setAttribute("data-sure", "1");
        b.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u061F \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646";
        return;
      }
      api("users.delete", { username: XA.edit.username }).then(function(r) {
        XA.users = r.users;
        XA.edit = null;
        toast("\u06A9\u0627\u0631\u0628\u0631 \u062D\u0630\u0641 \u0634\u062F");
        render();
      }).catch(function(er) {
        toast(er.message);
      });
      return;
    }
    if (a === "roleNew") {
      XA.redit = { exists: false, role: "", desc: "", perms: [] };
      render();
      return;
    }
    if (a === "roleEdit") {
      var r0 = XA.roles.filter(function(x) {
        return x.role === b.getAttribute("data-r");
      })[0];
      XA.redit = Object.assign({ exists: true }, cl(r0));
      render();
      return;
    }
    if (a === "roleCancel") {
      XA.redit = null;
      render();
      return;
    }
    if (a === "roleSave") {
      xBusy(b, true);
      api("roles.save", { role: { role: document.getElementById("xr-name").value.trim(), desc: document.getElementById("xr-desc").value.trim(), perms: xChecked("rp") } }).then(function(r) {
        XA.roles = r.roles;
        XA.redit = null;
        toast("\u0646\u0642\u0634 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F");
        render();
      }).catch(function(er) {
        toast(er.message);
        xBusy(b, false);
      });
      return;
    }
    if (a === "roleDel") {
      if (b.getAttribute("data-sure") !== "1") {
        b.setAttribute("data-sure", "1");
        b.textContent = "\u0645\u0637\u0645\u0626\u0646\u06CC\u061F \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646";
        return;
      }
      api("roles.delete", { role: XA.redit.role }).then(function(r) {
        XA.roles = r.roles;
        XA.redit = null;
        toast("\u0646\u0642\u0634 \u062D\u0630\u0641 \u0634\u062F");
        render();
      }).catch(function(er) {
        toast(er.message);
      });
      return;
    }
    if (a === "pwSave") {
      xBusy(b, true);
      api("password", { oldPassword: document.getElementById("xp-old").value, newPassword: document.getElementById("xp-new").value }).then(function(r) {
        AUTH.token = r.token;
        try {
          LS.setItem("pk_auth", JSON.stringify({ token: AUTH.token, user: AUTH.user }));
        } catch (e2) {
        }
        document.getElementById("xp-old").value = "";
        document.getElementById("xp-new").value = "";
        toast("\u0631\u0645\u0632 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F");
        xBusy(b, false);
      }).catch(function(er) {
        toast(er.message);
        xBusy(b, false);
      });
      return;
    }
  });
  boot();
  const IKIND = { sale: "\u0641\u0631\u0648\u0634", consign: "\u0627\u0645\u0627\u0646\u06CC", sample: "\u0646\u0645\u0648\u0646\u0647", trial: "\u0622\u0632\u0645\u0648\u0646 \u062A\u063A\u0630\u06CC\u0647\u200C\u0627\u06CC" };
  const PTYPES = [{ k: "dogS", n: "\u0633\u06AF \u0628\u0627\u0644\u063A \u0646\u0698\u0627\u062F \u06A9\u0648\u0686\u06A9", s: "\u0633\u06AF \u06A9\u0648\u0686\u06A9" }, { k: "dogL", n: "\u0633\u06AF \u0628\u0627\u0644\u063A \u0646\u0698\u0627\u062F \u0628\u0632\u0631\u06AF", s: "\u0633\u06AF \u0628\u0632\u0631\u06AF" }, { k: "catA", n: "\u06AF\u0631\u0628\u0647 \u0628\u0627\u0644\u063A", s: "\u06AF\u0631\u0628\u0647 \u0628\u0627\u0644\u063A" }, { k: "catK", n: "\u06AF\u0631\u0628\u0647 \u06A9\u06CC\u062A\u0646", s: "\u06AF\u0631\u0628\u0647 \u06A9\u06CC\u062A\u0646" }];
  const PPACKS = [{ k: "bag", n: "\u06A9\u06CC\u0633\u0647", kg: 10 }, { k: "bucket", n: "\u0633\u0637\u0644", kg: 3 }, { k: "half", n: "\u0628\u0633\u062A\u0647", kg: 0.5, lbl: "\u0646\u06CC\u0645 \u06A9\u06CC\u0644\u0648\u06CC\u06CC" }, { k: "bucket2", n: "\u0633\u0637\u0644", kg: 2 }];
  const pType = (k) => PTYPES.find((x) => x.k === k), pPack = (k) => PPACKS.find((x) => x.k === k);
  const packName = (p) => p.n + " " + (p.lbl || faNum(p.kg) + " \u06A9\u06CC\u0644\u0648\u06CC\u06CC");
  const kgF = (n) => faNum(Number.isInteger(n) ? n : n.toFixed(1)).replace(".", "\u066B");
  const INV_DEF = () => ({ seller: { name: "\u0646\u0627\u0631\u0646\u06CC\u0627", legal: "\u0634\u0631\u06A9\u062A \u0646\u0627\u0631\u0646\u06CC\u0627\u060C \u0628\u062E\u0634 \u0628\u0627\u0632\u0631\u06AF\u0627\u0646\u06CC", econ: "", phone: "", address: "", postal: "" }, tax: 10, pricePerKg: 75e4, counters: { inv: 1001, del: 1001 } });
  state.set = INV_DEF();
  state.invs = [];
  state.invd = null;
  state.invv = null;
  state.setLoaded = false;
  state.setNote = "";
  const MAXL = 12;
  function isInvTab() {
    return ["inv", "invnew", "invview", "set"].includes(state.tab);
  }
  function invView() {
    return state.tab === "inv" ? viewInv() : state.tab === "invnew" ? viewInvNew() : state.tab === "invview" ? viewInvView() : viewSet();
  }
  const skuPrice = (t, p) => (Number(state.set.pricePerKg) || 0) * (pPack(p) || { kg: 0 }).kg;
  const linePrice = (l) => l.free ? 0 : Number(l.price) > 0 ? Number(l.price) : skuPrice(l.type, l.pack);
  const lineKg = (l) => {
    const p = pPack(l.pack);
    return p ? p.kg * Number(l.qty || 0) : 0;
  };
  const lineAmt = (l, kind) => kind === "sample" || kind === "trial" ? 0 : Math.round(Number(l.qty || 0) * (l.type ? linePrice(l) : Number(l.price || 0)));
  function invTotals(d) {
    const sub = d.lines.reduce((s, l) => s + lineAmt(l, d.kind), 0);
    const rate = d.docType === "inv" ? Number(d.taxRate !== void 0 ? d.taxRate : state.set.tax || 0) : 0;
    const tax = Math.round(sub * rate / 100);
    return { sub, rate, tax, total: sub + tax };
  }
  function newDraft(docType) {
    return {
      docType,
      clinicId: "",
      cq: "",
      buyer: { name: "", address: "", phone: "", econ: "", postal: "" },
      kind: docType === "inv" ? "sale" : "sample",
      date: today(),
      payDays: 0,
      payCustom: false,
      note: "",
      lines: [],
      form: fmDef(),
      prevOn: false
    };
  }
  const docNo = (t, n) => (t === "inv" ? "\u0641-" : "\u062A-") + faNum(n);
  function pendingOrders() {
    const out = [];
    state.clinics.forEach((c) => groupsOf(c).forEach((G) => {
      if (!G.d0.invoiceNo) out.push({ c, G });
    }));
    return out;
  }
  function mapOrderLine(d) {
    const tk = d.tk || (PTYPES.find((x) => String(d.product || "").indexOf(x.n) === 0) || {}).k || "";
    let pk = d.pk;
    if (!pk) {
      const pn = String(d.packName || d.product || "");
      pk = pn.indexOf("\u0646\u06CC\u0645") >= 0 ? "half" : pn.indexOf("\u06F1\u06F0") >= 0 || pn.indexOf("\u06A9\u06CC\u0633\u0647") >= 0 ? "bag" : pn.indexOf("\u06F2 ") >= 0 ? "bucket2" : pn.indexOf("\u0633\u0637\u0644") >= 0 || pn.indexOf("\u06F3") >= 0 ? "bucket" : "";
    }
    if (!tk || !pk) return null;
    const p = Number(d.unitPrice) || Math.round((Number(d.plannedAmount || d.amount) || 0) / (Number(d.qty) || 1));
    return { type: tk, pack: pk, qty: Number(d.qty), price: p > 0 ? p : 0, free: false, batch: d.batch || "" };
  }
  function viewInv() {
    const po = pendingOrders();
    let h = "";
    const ao = allOrders();
    h += `<h2 class="pg">\u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u061B \u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646 \u0641\u0627\u06A9\u062A\u0648\u0631 \u0631\u0648\u06CC \u0647\u0631 \u0633\u0641\u0627\u0631\u0634 \u0628\u0632\u0646 <span class="n">${faNum(ao.length)}</span></h2>`;
    h += ao.length ? `<div class="olist">${ao.map(({ c, G }) => {
      const k = G.d0.kind, ty = k === "sample" ? "del" : "inv", kk = isPF(k) ? "sale" : k, done = !!(G.d0.invoiceNo || G.d0.formNo);
      return `<div class="orow"><button class="obtn" data-act="invDirect" data-oc="${esc(c.id)}" data-gk="${esc(G.k)}" data-t="${ty}" data-k="${kk}"><span class="on">${esc(c.name)}</span><span class="om"><span class="pill ${kindPill(G)}">${kindLabel(G)}</span><small>${fa(G.d0.date)}</small>${done ? '<span class="pill s-ordered">\u0641\u0627\u06A9\u062A\u0648\u0631 \u0634\u062F</span>' : ""}</span></button></div>`;
    }).join("")}</div>` : '<div class="empty">\u0647\u0646\u0648\u0632 \u0633\u0641\u0627\u0631\u0634\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.</div>';
    h += `<details class="grp"><summary><h2>\u0641\u0627\u06A9\u062A\u0648\u0631 \u06CC\u0627 \u0641\u0631\u0645 \u0622\u0632\u0627\u062F (\u0628\u062F\u0648\u0646 \u0633\u0641\u0627\u0631\u0634)</h2><span class="chev"></span></summary><div class="panel"><button class="actbtn" data-act="invStart" data-t="inv"><span>\u0641\u0627\u06A9\u062A\u0648\u0631 \u0631\u0633\u0645\u06CC \u062C\u062F\u06CC\u062F<small>\u0628\u0627 \u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0631\u0648\u0634\u0646\u062F\u0647\u060C \u0645\u0627\u0644\u06CC\u0627\u062A \u0648 \u062C\u0645\u0639 \u06A9\u0644</small></span></button>
  <button class="actbtn" data-act="invStart" data-t="del"><span>\u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644 \u062C\u062F\u06CC\u062F<small>\u0641\u0631\u0648\u0634\u060C \u0627\u0645\u0627\u0646\u06CC\u060C \u0646\u0645\u0648\u0646\u0647 \u06CC\u0627 \u0622\u0632\u0645\u0648\u0646 \u062A\u063A\u0630\u06CC\u0647\u200C\u0627\u06CC\u060C \u0628\u062F\u0648\u0646 \u0642\u06CC\u0645\u062A</small></span></button></div></details>
  <div class="panel" style="margin-top:8px"><button class="actbtn" data-go="set"><span>\u0642\u06CC\u0645\u062A\u200C\u0647\u0627 \u0648 \u0645\u0634\u062E\u0635\u0627\u062A<small>\u0644\u06CC\u0633\u062A \u0642\u06CC\u0645\u062A \u062B\u0627\u0628\u062A\u060C \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0646\u0627\u0631\u0646\u06CC\u0627\u060C \u0646\u0631\u062E \u0645\u0627\u0644\u06CC\u0627\u062A</small></span></button></div>`;
    const list = state.invs.slice().sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    h += '<h2 class="pg">\u0627\u0633\u0646\u0627\u062F \u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647</h2>';
    h += list.length ? `<div class="list">${list.map((v) => `<button class="pickbtn" data-act="invOpen" data-iid="${esc(v.id)}"><span class="mcol"><b>${esc(v.buyer && v.buyer.name || "")}</b><small class="sline">${v.docType === "inv" ? "\u0641\u0627\u06A9\u062A\u0648\u0631" : "\u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644"} ${docNo(v.docType, v.no)}\u060C ${fa(v.date)}</small></span><span class="pill s-${v.docType === "inv" ? "ordered" : "sample"}">${v.docType === "inv" || v.kind === "sale" || v.kind === "consign" ? fmt(v.total || 0) : IKIND[v.kind]}</span></button>`).join("")}</div>` : '<div class="empty">\u0647\u0646\u0648\u0632 \u0633\u0646\u062F\u06CC \u0633\u0627\u062E\u062A\u0647 \u0646\u0634\u062F\u0647.</div>';
    return h;
  }
  function viewSet() {
    const s = state.set, S = s.seller;
    let h = '<div class="note">\u0627\u06CC\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0631\u0648\u06CC \u0641\u0627\u06A9\u062A\u0648\u0631 \u0648 \u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644 \u0686\u0627\u067E \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u062A\u063A\u06CC\u06CC\u0631\u0634 \u0631\u0648\u06CC \u0627\u0633\u0646\u0627\u062F \u0642\u0628\u0644\u06CC \u0627\u062B\u0631 \u0646\u062F\u0627\u0631\u062F.</div>';
    h += `<div class="xcard"><h2>\u0645\u0634\u062E\u0635\u0627\u062A \u0646\u0627\u0631\u0646\u06CC\u0627</h2><div class="sec">
  <label>\u0646\u0627\u0645 \u0628\u0631\u0646\u062F<input data-s="name" value="${esc(S.name)}"></label>
  <label>\u0646\u0627\u0645 \u06A9\u0627\u0645\u0644 \u0641\u0631\u0648\u0634\u0646\u062F\u0647 (\u062F\u0631 \u06A9\u0627\u062F\u0631 \u0641\u0631\u0648\u0634\u0646\u062F\u0647)<input data-s="legal" value="${esc(S.legal || "")}"></label>
  <div class="grid2"><label>\u0634\u0645\u0627\u0631\u0647 \u0627\u0642\u062A\u0635\u0627\u062F\u06CC<input data-s="econ" class="ltr" inputmode="numeric" value="${esc(S.econ)}"></label><label>\u062A\u0644\u0641\u0646<input data-s="phone" class="ltr" inputmode="tel" value="${esc(S.phone)}"></label></div>
  <div class="grid2"><label>\u06A9\u062F \u067E\u0633\u062A\u06CC<input data-s="postal" class="ltr" inputmode="numeric" value="${esc(S.postal)}"></label><label>\u0646\u0631\u062E \u0645\u0627\u0644\u06CC\u0627\u062A (\u062F\u0631\u0635\u062F)<input data-t="tax" type="number" min="0" max="100" inputmode="decimal" value="${esc(s.tax)}"></label></div>
  <label>\u0622\u062F\u0631\u0633<input data-s="address" value="${esc(S.address)}"></label></div></div>`;
    h += `<div class="xcard"><h2>\u0642\u06CC\u0645\u062A \u0645\u062D\u0635\u0648\u0644\u0627\u062A</h2><div class="sec"><label>\u0642\u06CC\u0645\u062A \u0647\u0631 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645 (\u062A\u0648\u0645\u0627\u0646)<input data-ppk="1" type="number" min="0" inputmode="numeric" value="${s.pricePerKg || ""}" placeholder="\u0645\u062B\u0644\u0627\u064B \u06F7\u06F5\u06F0\u06F0\u06F0\u06F0"></label>
  <div class="mline">\u0642\u06CC\u0645\u062A \u0647\u0631 \u0628\u0633\u062A\u0647 \u0627\u0632 \u0631\u0648\u06CC \u0648\u0632\u0646\u0634 \u062D\u0633\u0627\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0647\u0645\u0647\u200C\u06CC \u0645\u062D\u0635\u0648\u0644\u0627\u062A (\u0633\u06AF \u0648 \u06AF\u0631\u0628\u0647) \u06CC\u06A9 \u0642\u06CC\u0645\u062A \u062F\u0627\u0631\u0646\u062F:</div>
  ${PPACKS.map((p) => `<div class="arow"><span>${packName(p)}</span><b>${fmt(skuPrice("", p.k))} \u062A\u0648\u0645\u0627\u0646</b></div>`).join("")}</div></div>`;
    if (state.setNote) h += `<div class="mline" style="text-align:center">${esc(state.setNote)}</div>`;
    return h;
  }
  const chip = (act, attrs, label, on) => `<button class="chip2" data-act="${act}" ${attrs} aria-pressed="${!!on}">${label}</button>`;
  const fmDef = () => ({ type: "", pack: "", qty: 1, batch: "", price: "", edit: -1 });
  function rowCells(d, l, i) {
    const priced = d.kind === "sale" || d.kind === "consign", kg = lineKg(l), p = pPack(l.pack);
    return `<tr><td>${faNum(i + 1)}</td><td class="tl">${esc(pType(l.type).n)}<small>${esc(packName(p))}${priced ? l.free ? "\u060C \u0631\u0627\u06CC\u06AF\u0627\u0646" : "\u060C " + fmt(linePrice(l)) : ""}</small>${l.batch ? `<small>\u0628\u0686: ${esc(l.batch)}</small>` : ""}</td><td>${faNum(l.qty)}</td><td>${kgF(kg)}</td>${priced ? `<td>${fmt(lineAmt(l, d.kind))}</td>` : ""}<td class="ta"><button class="btn small" data-act="rowEdit" data-i="${i}">\u0648\u06CC\u0631\u0627\u06CC\u0634</button><button class="btn small danger" data-act="rowDel" data-i="${i}">\u062D\u0630\u0641</button></td></tr>`;
  }
  function itemsHtml(d) {
    const f = d.form || (d.form = fmDef()), priced = d.kind === "sale" || d.kind === "consign";
    const q = d.lines.reduce((s, l) => s + Number(l.qty || 0), 0), kg = d.lines.reduce((s, l) => s + lineKg(l), 0);
    let h = `<div class="addbox"><b>${f.edit >= 0 ? "\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0631\u062F\u06CC\u0641 " + faNum(f.edit + 1) : "\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0644\u0627"}</b>
  <label>\u0645\u062D\u0635\u0648\u0644<select data-fm="type"><option value="">\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F</option>${PTYPES.filter((t) => t.k !== "catK" || f.type === "catK").map((t) => `<option value="${t.k}"${f.type === t.k ? " selected" : ""}>${t.n}</option>`).join("")}</select></label>
  <label>\u0645\u062F\u0644<select data-fm="pack"><option value="">\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F</option>${PPACKS.filter((p) => p.k !== "half" || f.pack === "half").filter((p) => !(f.type && f.type.startsWith("cat") && p.k === "bucket") && !(f.type && f.type.startsWith("dog") && (p.k === "bucket2" || p.k === "bag"))).map((p) => `<option value="${p.k}"${f.pack === p.k ? " selected" : ""}>${packName(p)}</option>`).join("")}</select></label>
  <div class="grid2"><label>\u062A\u0639\u062F\u0627\u062F<span class="qrow"><button class="chip2" data-act="fmQty" data-d="-1" aria-label="\u06A9\u0645">\u2212</button><input data-fm="qty" type="number" min="1" inputmode="numeric" value="${esc(f.qty)}"><button class="chip2" data-act="fmQty" data-d="1" aria-label="\u0632\u06CC\u0627\u062F">+</button></span></label>
  <label>\u0634\u0645\u0627\u0631\u0647 \u0628\u0686<input data-fm="batch" class="ltr" placeholder="\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC" value="${esc(f.batch)}"></label></div>
  ${priced ? `<label>\u0642\u06CC\u0645\u062A \u062F\u0644\u062E\u0648\u0627\u0647 (\u062E\u0627\u0644\u06CC = \u0642\u06CC\u0645\u062A \u0644\u06CC\u0633\u062A)<input data-fm="price" type="number" min="0" inputmode="numeric" value="${esc(f.price)}"></label><label class="chk"><input type="checkbox" data-fm="free"${f.free ? " checked" : ""}> \u0631\u0627\u06CC\u06AF\u0627\u0646 (\u0647\u062F\u06CC\u0647)</label>` : ""}
  <div class="grid2"><button class="btn primary big" data-act="fmAdd">${f.edit >= 0 ? "\u0630\u062E\u06CC\u0631\u0647\u200C\u06CC \u0631\u062F\u06CC\u0641" : "\u062B\u0628\u062A \u062F\u0631 \u0641\u0627\u06A9\u062A\u0648\u0631"}</button>${f.edit >= 0 ? '<button class="btn big" data-act="fmCancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>' : "<span></span>"}</div></div>`;
    h += d.lines.length ? `<div class="tblwrap"><table class="itbl"><thead><tr><th>\u0631\u062F\u06CC\u0641</th><th>\u0634\u0631\u062D \u06A9\u0627\u0644\u0627</th><th>\u062A\u0639\u062F\u0627\u062F</th><th>\u0648\u0632\u0646</th>${priced ? "<th>\u0645\u0628\u0644\u063A</th>" : ""}<th></th></tr></thead><tbody>${d.lines.map((l, i) => rowCells(d, l, i)).join("")}</tbody><tfoot><tr><td colspan="2">\u062C\u0645\u0639</td><td>${faNum(q)}</td><td>${kgF(kg)}</td>${priced ? "<td></td>" : ""}<td></td></tr></tfoot></table></div>` : '<div class="empty">\u0647\u0646\u0648\u0632 \u0631\u062F\u06CC\u0641\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647. \u06A9\u0627\u0644\u0627 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u0648 \xAB\u062B\u0628\u062A \u062F\u0631 \u0641\u0627\u06A9\u062A\u0648\u0631\xBB \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F.</div>';
    return h;
  }
  function buyerHtml(d, isInv) {
    const sel = d.clinicId && d.clinicId !== "__new" ? getC(d.clinicId) : null;
    if (sel) return `<div class="selbuyer"><b>${esc(sel.name)}</b><span class="mline">${esc(d.buyer.phone || "")} ${esc(d.buyer.address || "")}</span><button class="btn small" data-act="ivBuyerClear">\u062A\u063A\u06CC\u06CC\u0631</button></div>
   <details class="more"><summary>\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0645\u0634\u062E\u0635\u0627\u062A${isInv ? " \u0648 \u06A9\u062F \u0627\u0642\u062A\u0635\u0627\u062F\u06CC" : ""}</summary><div class="sec"><label>\u062A\u0644\u0641\u0646<input data-b="phone" class="ltr" value="${esc(d.buyer.phone)}"></label><label>\u0622\u062F\u0631\u0633<input data-b="address" value="${esc(d.buyer.address)}"></label>${isInv ? `<div class="grid2"><label>\u06A9\u062F \u0645\u0644\u06CC / \u0634\u0645\u0627\u0631\u0647 \u0627\u0642\u062A\u0635\u0627\u062F\u06CC<input data-b="econ" class="ltr" inputmode="numeric" value="${esc(d.buyer.econ)}"></label><label>\u06A9\u062F \u067E\u0633\u062A\u06CC<input data-b="postal" class="ltr" inputmode="numeric" value="${esc(d.buyer.postal)}"></label></div>` : ""}</div></details>`;
    if (d.clinicId === "__new") return `<div class="sec"><label>\u0646\u0627\u0645 \u062E\u0631\u06CC\u062F\u0627\u0631<input data-b="name" value="${esc(d.buyer.name)}"></label><div class="grid2"><label>\u062A\u0644\u0641\u0646<input data-b="phone" class="ltr" inputmode="tel" value="${esc(d.buyer.phone)}"></label>${isInv ? `<label>\u06A9\u062F \u0645\u0644\u06CC / \u0634\u0645\u0627\u0631\u0647 \u0627\u0642\u062A\u0635\u0627\u062F\u06CC<input data-b="econ" class="ltr" inputmode="numeric" value="${esc(d.buyer.econ)}"></label>` : "<span></span>"}</div><label>\u0622\u062F\u0631\u0633<input data-b="address" value="${esc(d.buyer.address)}"></label>${isInv ? `<label>\u06A9\u062F \u067E\u0633\u062A\u06CC<input data-b="postal" class="ltr" inputmode="numeric" value="${esc(d.buyer.postal)}"></label>` : ""}<div class="mline">\u0628\u0627 \u062B\u0628\u062A \u0633\u0646\u062F\u060C \u0627\u06CC\u0646 \u062E\u0631\u06CC\u062F\u0627\u0631 \u0628\u0647 \xAB\u0645\u0631\u0627\u06A9\u0632\xBB \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</div><button class="btn small" data-act="ivBuyerClear" style="justify-self:start">\u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0644\u06CC\u0633\u062A</button></div>`;
    if (!d.cOpen) return `<button class="cbtn" data-act="ivCToggle"><span>\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0631\u06A9\u0632\u2026</span><span aria-hidden="true">\u25BE</span></button>`;
    return `<button class="cbtn open" data-act="ivCToggle"><span>\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0631\u06A9\u0632</span><span aria-hidden="true">\u25B4</span></button><div class="cpanel"><input data-v="cq" id="cq" class="qsearch" placeholder="\u062C\u0633\u062A\u062C\u0648\u06CC \u0646\u0627\u0645 \u0645\u0631\u06A9\u0632\u2026" value="${esc(d.cq)}" autocomplete="off"><button class="btn" data-act="ivNewBuyer" style="width:100%;margin-bottom:8px">+ \u062E\u0631\u06CC\u062F\u0627\u0631 \u062C\u062F\u06CC\u062F</button><div class="list cscroll" id="cres">${cresHtml(d)}</div></div>`;
  }
  function cresHtml(d) {
    const q = (d.cq || "").trim();
    const l = state.clinics.filter((c) => !q || String(c.name || "").includes(q)).sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "fa"));
    return l.map((c) => `<button class="pickbtn" data-act="ivPickC" data-pc="${esc(c.id)}"><span class="mcol"><b>${esc(c.name)}</b><small class="sline">${esc(c.district || c.address || "")}</small></span></button>`).join("") || '<div class="empty">\u0645\u0631\u06A9\u0632\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F</div>';
  }
  function viewInvNew() {
    if (!state.invd) state.invd = newDraft("inv");
    const d = state.invd, isInv = d.docType === "inv", priced = d.kind === "sale" || d.kind === "consign";
    const kinds = isInv ? ["sale", "consign"] : ["sale", "consign", "sample", "trial"];
    const pays = d.kind === "consign" ? [30, 60] : [0, 30, 60];
    let h = `<div class="seg" role="group"><button data-act="ivType" data-t="inv" aria-pressed="${isInv}">\u0641\u0627\u06A9\u062A\u0648\u0631 \u0631\u0633\u0645\u06CC</button><button data-act="ivType" data-t="del" aria-pressed="${!isInv}">\u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644</button></div>`;
    h += `<div class="xcard"><h2>\u062E\u0631\u06CC\u062F\u0627\u0631</h2>${buyerHtml(d, isInv)}</div>`;
    const eg = (n, items) => `<div class="eqgrid" style="grid-template-columns:repeat(${n},1fr)">${items}</div>`;
    h += `<div class="xcard"><h2>${isInv ? "\u0646\u0648\u0639 \u0641\u0627\u06A9\u062A\u0648\u0631" : "\u0646\u0648\u0639 \u062A\u062D\u0648\u06CC\u0644"}</h2>${eg(2, kinds.map((k) => chip("ivKind", `data-k="${k}"`, IKIND[k], d.kind === k)).join(""))}</div>`;
    h += `<div class="xcard"><h2>\u062A\u0627\u0631\u06CC\u062E <small class="dnow">${fa(d.date)}</small></h2>${eg(3, chip("ivDate", 'data-off="0"', "\u0627\u0645\u0631\u0648\u0632", d.date === addDays(0)) + chip("ivDate", 'data-off="-1"', "\u062F\u06CC\u0631\u0648\u0632", d.date === addDays(-1)) + '<button class="chip2" data-act="toggleJp">\u062A\u0627\u0631\u06CC\u062E \u062F\u06CC\u06AF\u0631</button>')}<div class="fld"><div class="jw2" hidden style="margin-top:8px">${jpick("", d.date)}</div></div></div>`;
    if (priced) h += `<div class="xcard"><h2>${d.kind === "consign" ? "\u0645\u0647\u0644\u062A \u062A\u0633\u0648\u06CC\u0647" : "\u0634\u0631\u0627\u06CC\u0637 \u062A\u0633\u0648\u06CC\u0647"}</h2>${eg(pays.length + 1, pays.map((n) => chip("ivPay", `data-n="${n}"`, n ? faNum(n) + " \u0631\u0648\u0632\u0647" : "\u0646\u0642\u062F\u06CC", !d.payCustom && d.payDays === n)).join("") + chip("ivPayC", "", "\u062F\u0644\u062E\u0648\u0627\u0647", d.payCustom))}
   ${d.payCustom ? `<label style="margin-top:8px">\u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)<input data-v="payc" type="number" min="1" inputmode="numeric" value="${d.payDays || ""}" placeholder="\u0645\u062B\u0644\u0627\u064B \u06F4\u06F5"></label>` : ""}
   <label style="margin-top:8px">\u062A\u0648\u0636\u06CC\u062D \u0634\u0631\u0627\u06CC\u0637 \u062A\u0633\u0648\u06CC\u0647 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)<input data-v="paynote" value="${esc(d.payNote || "")}" placeholder="\u0645\u062B\u0644\u0627\u064B \u0686\u06A9 \u06F3 \u0645\u0627\u0647\u0647 \u06CC\u0627 \u062A\u0633\u0648\u06CC\u0647 \u067E\u0633 \u0627\u0632 \u0641\u0631\u0648\u0634 \u06F2\u06F0 \u06A9\u06CC\u0633\u0647"></label>
   ${d.payDays > 0 ? `<div class="mline" style="margin-top:6px">\u0633\u0631\u0631\u0633\u06CC\u062F \u062E\u0648\u062F\u06A9\u0627\u0631: <b>${fa(addTo(d.date, d.payDays))}</b></div>` : ""}</div>`;
    h += `<div class="xcard"><h2>\u0627\u0642\u0644\u0627\u0645</h2><div class="sec">${itemsHtml(d)}</div></div>`;
    h += `<div class="xcard"><h2>\u062A\u0648\u0636\u06CC\u062D\u0627\u062A</h2><textarea data-v="note" rows="2" placeholder="\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC">${esc(d.note)}</textarea></div>`;
    h += `<div class="xcard" id="ivsum">${sumHtml(d)}</div>`;
    h += `<div class="grid2"><button class="btn big" data-act="ivPrev">\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634</button><button class="btn primary big" data-act="ivSave">\u062B\u0628\u062A \u0648 \u0633\u0627\u062E\u062A PDF</button></div>`;
    if (d.prevOn && state.prevImg) h += `<div class="xcard" id="prevbox" style="padding:10px!important"><h2>\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 ${isInv ? "\u0641\u0627\u06A9\u062A\u0648\u0631" : "\u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644"} (\u062B\u0628\u062A\u200C\u0646\u0634\u062F\u0647)</h2><img alt="\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634" style="width:100%;border:1px solid var(--line);border-radius:6px;background:#fff" src="${state.prevImg}"></div>`;
    return h;
  }
  function sumHtml(d) {
    const t = invTotals(d);
    if (!(d.kind === "sale" || d.kind === "consign")) return '<div class="mline">\u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u0646\u0648\u0639 \u062A\u062D\u0648\u06CC\u0644\u060C \u0642\u06CC\u0645\u062A \u0644\u0627\u0632\u0645 \u0646\u06CC\u0633\u062A.</div>';
    return `<div class="arow"><span>\u062C\u0645\u0639 \u0627\u0642\u0644\u0627\u0645</span><b>${fmt(t.sub)} \u062A\u0648\u0645\u0627\u0646</b></div>${d.docType === "inv" ? `<div class="arow"><span>\u0645\u0627\u0644\u06CC\u0627\u062A (${faNum(t.rate)}\u066A)</span><b>\u2014</b></div>` : ""}<div class="arow"><span><b>\u0645\u0628\u0644\u063A \u0646\u0647\u0627\u06CC\u06CC</b></span><b class="due" style="color:var(--br2)">${fmt(d.docType === "inv" ? t.sub : t.total)} \u062A\u0648\u0645\u0627\u0646</b></div>`;
  }
  function viewInvView() {
    const v = state.invv;
    if (!v) return viewInv();
    return `<div class="xcard" style="padding:10px!important"><img id="pdfimg" alt="\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0633\u0646\u062F" style="width:100%;border:1px solid var(--line);border-radius:6px;background:#fff" src="${state.invImg || ""}"></div>
  <div class="grid2" style="margin-block:8px"><button class="btn primary" data-act="invPdf">\u062F\u0627\u0646\u0644\u0648\u062F PDF</button><button class="btn" data-go="inv">\u0641\u0647\u0631\u0633\u062A \u0627\u0633\u0646\u0627\u062F</button></div>
  <div class="mline" style="text-align:center">${v.docType === "inv" ? "\u0641\u0627\u06A9\u062A\u0648\u0631" : "\u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644"} ${docNo(v.docType, v.no)} \u062B\u0628\u062A \u0634\u062F${v.clinicId && v.clinicId !== "__new" ? " \u0648 \u062A\u062D\u0648\u06CC\u0644\u200C\u0647\u0627 \u062F\u0631 \u067E\u0631\u0648\u0646\u062F\u0647\u200C\u06CC \u0645\u0631\u06A9\u0632 \u0622\u0645\u062F" : ""}.</div>`;
  }
  const PW = 1240, PH = 1754;
  const FONT = "'Vazirmatn','YekanBakh','Noto Naskh Arabic',Tahoma,'DejaVu Sans',sans-serif";
  function rowsHaveBatch(v) {
    return v.lines.some((l) => l.batch);
  }
  async function drawDoc(v) {
    try {
      await Promise.all([document.fonts.load("400 24px Vazirmatn", "\u0646\u0627\u0631\u0646\u06CC\u0627 \u06F1\u06F2\u06F3"), document.fonts.load("700 24px Vazirmatn", "\u0646\u0627\u0631\u0646\u06CC\u0627 \u06F1\u06F2\u06F3")]);
    } catch (_) {
    }
    const cv = document.createElement("canvas");
    cv.width = PW;
    cv.height = PH;
    const g = cv.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, PW, PH);
    g.direction = "rtl";
    g.textBaseline = "middle";
    const M = 64, R = PW - M, L = M, W = R - L, INK = "#1c1c1c", MUT = "#5b5b5b", LINE = "#9a9a9a", BR = "#e8590c";
    const T = (s, x2, y2, o = {}) => {
      o = Object.assign({ size: 26, w: 400, al: "right", c: INK }, o);
      g.font = `${o.w} ${o.size}px ${FONT}`;
      g.fillStyle = o.c;
      g.textAlign = o.al;
      let t = String(s != null ? s : "");
      if (o.max) {
        while (g.measureText(t).width > o.max && o.size > 14) {
          o.size -= 1;
          g.font = `${o.w} ${o.size}px ${FONT}`;
        }
        if (g.measureText(t).width > o.max) {
          while (t.length > 2 && g.measureText(t + "\u2026").width > o.max) t = t.slice(0, -1);
          t += "\u2026";
        }
      }
      g.fillText(t, x2, y2);
    };
    const Ln = (x1, y1, x2, y2, c = LINE, w = 2) => {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    };
    const Bx = (x2, y2, w, h, fill, stroke) => {
      if (fill) {
        g.fillStyle = fill;
        g.fillRect(x2, y2, w, h);
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = 2;
        g.strokeRect(x2, y2, w, h);
      }
    };
    const S = __spreadValues({}, state.set.seller);
    S.name = (S.name || "").replace(/^بازرگانی\s*/, "").trim() || "\u0646\u0627\u0631\u0646\u06CC\u0627";
    const wrapT = (s, x2, y2, mw, o) => {
      o = Object.assign({ size: 25 }, o);
      g.font = `400 ${o.size}px ${FONT}`;
      const ws = String(s).split(" ");
      let ln = "", lines = [];
      ws.forEach((w) => {
        const tr = ln ? ln + " " + w : w;
        if (g.measureText(tr).width > mw && ln) {
          lines.push(ln);
          ln = w;
        } else ln = tr;
      });
      if (ln) lines.push(ln);
      lines.forEach((q, i) => T(q, x2, y2 + i * 34, o));
      return lines.length;
    };
    const termText = (v2) => {
      const days = Number(v2.payDays) || 0;
      let base = v2.kind === "consign" ? days ? `\u0645\u0647\u0644\u062A \u062A\u0633\u0648\u06CC\u0647: ${faNum(days)} \u0631\u0648\u0632 (\u062A\u0627 ${fa(v2.due)})` : "\u0627\u0645\u0627\u0646\u06CC" : days ? `\u067E\u0631\u062F\u0627\u062E\u062A ${faNum(days)} \u0631\u0648\u0632\u0647 (\u0633\u0631\u0631\u0633\u06CC\u062F ${fa(v2.due)})` : v2.payCustom ? "" : "\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0642\u062F\u06CC";
      return [base, v2.payNote].filter(Boolean).join(" \u2014 ") || "\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0642\u062F\u06CC";
    };
    const isInv = v.docType === "inv", priced = v.kind === "sale" || v.kind === "consign";
    Bx(0, 0, PW, 16, BR);
    T(S.name, R, 86, { size: 50, w: 700, c: BR });
    T("\u063A\u0630\u0627\u06CC \u062E\u0634\u06A9 \u067E\u062A\u060C \u062A\u0648\u0644\u06CC\u062F \u0627\u06CC\u0631\u0627\u0646", R, 134, { size: 24, c: MUT });
    T(isInv ? v.kind === "consign" ? "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0627\u0645\u0627\u0646\u06CC" : "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0641\u0631\u0648\u0634" : "\u0641\u0631\u0645 \u062A\u062D\u0648\u06CC\u0644 \u0645\u062D\u0635\u0648\u0644", PW / 2, 86, { size: 42, w: 700, al: "center" });
    T("\u0634\u0645\u0627\u0631\u0647: " + docNo(v.docType, v.no), L, 70, { size: 26, w: 700, al: "left" });
    T("\u062A\u0627\u0631\u06CC\u062E: " + fa(v.date), L, 114, { size: 26, al: "left" });
    if (!isInv) T("\u0646\u0648\u0639 \u062A\u062D\u0648\u06CC\u0644: " + IKIND[v.kind], L, 158, { size: 26, al: "left" });
    Ln(L, 178, R, 178, INK, 3);
    let y = 200;
    const party = (title, rows2) => {
      const h = 60 + rows2.length * 46;
      Bx(L, y, W, h, null, LINE);
      Bx(L, y, W, 48, "#f1f1f1", LINE);
      T(title, R - 16, y + 24, { size: 26, w: 700 });
      rows2.forEach((r, i) => {
        const yy = y + 48 + 23 + i * 46 + 8;
        T(r[0] + ":", R - 16, yy, { size: 23, c: MUT });
        T(r[1] || "\u2014", R - 16 - 150, yy, { size: 25, max: W - 190 });
      });
      y += h + 18;
    };
    if (isInv) {
      const rowsS = [["\u0646\u0627\u0645", S.legal || S.name], ["\u0634\u0645\u0627\u0631\u0647 \u0627\u0642\u062A\u0635\u0627\u062F\u06CC", S.econ], ["\u062A\u0644\u0641\u0646", S.phone], ["\u0622\u062F\u0631\u0633", S.address]];
      party("\u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0631\u0648\u0634\u0646\u062F\u0647", rowsS.filter((r) => r[1] || r[0] === "\u0646\u0627\u0645"));
    }
    const b = v.buyer || {};
    const rowsB = isInv ? [["\u0646\u0627\u0645", b.name], ["\u06A9\u062F \u0645\u0644\u06CC / \u0634\u0645\u0627\u0631\u0647 \u0627\u0642\u062A\u0635\u0627\u062F\u06CC", b.econ], ["\u062A\u0644\u0641\u0646", b.phone], ["\u06A9\u062F \u067E\u0633\u062A\u06CC", b.postal], ["\u0622\u062F\u0631\u0633", b.address]] : [["\u0646\u0627\u0645 \u062E\u0631\u06CC\u062F\u0627\u0631", b.name], ["\u062A\u0644\u0641\u0646", b.phone], ["\u0622\u062F\u0631\u0633", b.address]];
    party("\u0645\u0634\u062E\u0635\u0627\u062A \u062E\u0631\u06CC\u062F\u0627\u0631", rowsB.filter((r) => r[1] || r[0].startsWith("\u0646\u0627\u0645")));
    const cols = isInv ? [["\u0631\u062F\u06CC\u0641", 72], ["\u0634\u0631\u062D \u06A9\u0627\u0644\u0627", 0], ["\u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC", 200], ["\u062A\u0639\u062F\u0627\u062F", 90], ["\u0648\u0632\u0646 (\u06A9\u06CC\u0644\u0648)", 130], ["\u0642\u06CC\u0645\u062A \u0648\u0627\u062D\u062F", 150], ["\u0645\u0628\u0644\u063A", 170]] : [["\u0631\u062F\u06CC\u0641", 72], ["\u0634\u0631\u062D \u06A9\u0627\u0644\u0627", 0], ["\u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC", 230], ["\u062A\u0639\u062F\u0627\u062F", 100], ["\u0648\u0632\u0646 (\u06A9\u06CC\u0644\u0648)", 160]];
    const fixed = cols.reduce((s, c) => s + c[1], 0);
    cols.find((c) => c[1] === 0)[1] = W - fixed;
    const xs = [];
    let x = R;
    cols.forEach((c) => {
      xs.push([x, c[1]]);
      x -= c[1];
    });
    const RH = rowsHaveBatch(v) ? 72 : 58, HH = 54;
    Bx(L, y, W, HH, "#f1f1f1", LINE);
    cols.forEach((c, i) => {
      T(c[0], xs[i][0] - xs[i][1] / 2, y + HH / 2, { size: 23, w: 700, al: "center" });
    });
    let ty = y + HH;
    const rows = v.lines;
    rows.forEach((l, ri) => {
      Bx(L, ty, W, RH, null, LINE);
      const am = lineAmt(l, v.kind);
      const vals = [faNum(ri + 1), l.name, l.packName || l.unit || "", faNum(l.qty), l.kg ? kgF(l.kg * l.qty) : "\u2014"];
      if (cols.length > 5) {
        vals.push(l.free ? "\u0631\u0627\u06CC\u06AF\u0627\u0646" : fmt(l.price || 0), fmt(am));
      }
      const hb = !!l.batch;
      vals.forEach((s, i) => T(s, i === 1 ? xs[i][0] - 12 : xs[i][0] - xs[i][1] / 2, ty + RH / 2 + 2 - (i === 1 && hb ? 12 : 0), { size: 24, al: i === 1 ? "right" : "center", max: xs[i][1] - 24 }));
      if (hb) T("\u0628\u0686: " + l.batch, xs[1][0] - 12, ty + RH / 2 + 22, { size: 19, c: MUT, max: xs[1][1] - 24 });
      ty += RH;
    });
    cols.forEach((c, i) => {
      Ln(xs[i][0] - xs[i][1], y, xs[i][0] - xs[i][1], ty, LINE, 2);
    });
    ty += 14;
    {
      const q = rows.reduce((s, l) => s + Number(l.qty || 0), 0), kg = rows.reduce((s, l) => s + (l.kg ? l.kg * l.qty : 0), 0);
      T("\u062C\u0645\u0639 \u062A\u0639\u062F\u0627\u062F: " + faNum(q) + "\u060C \u062C\u0645\u0639 \u0648\u0632\u0646: " + kgF(kg) + " \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645", R, ty + 14, { size: 24, w: 700 });
      ty += 48;
    }
    if (priced && !isInv) {
      T("\u0634\u0631\u0627\u06CC\u0637:", R, ty + 20, { size: 25, w: 700 });
      const nl = wrapT(termText(v), R - 110, ty + 20, W - 140, { size: 25 });
      ty += 40 + nl * 34;
    } else if (priced) {
      const tt = invTotals(v);
      const bw = 470, bx = L;
      let ry = ty;
      const row = (a, bv, bold) => {
        Bx(bx, ry, bw, 50, bold ? "#fff0e3" : null, LINE);
        T(a, bx + bw - 16, ry + 26, { size: 25, w: bold ? 700 : 400 });
        T(bv, bx + 16, ry + 26, { size: 26, w: bold ? 700 : 400, al: "left", c: bold ? BR : INK });
        ry += 50;
      };
      row("\u062C\u0645\u0639 \u0627\u0642\u0644\u0627\u0645", fmt(tt.sub) + " \u062A\u0648\u0645\u0627\u0646");
      if (isInv) row(`\u0645\u0627\u0644\u06CC\u0627\u062A (${faNum(tt.rate)}\u066A)`, "");
      row("\u0645\u0628\u0644\u063A \u0646\u0647\u0627\u06CC\u06CC", fmt(tt.sub) + " \u062A\u0648\u0645\u0627\u0646", true);
      T("\u0634\u0631\u0627\u06CC\u0637 \u067E\u0631\u062F\u0627\u062E\u062A:", R, ty + 24, { size: 25, w: 700 });
      const nl = wrapT(termText(v), R - 215, ty + 24, W - bw - 250, { size: 25 });
      ty = Math.max(ry, ty + 30 + nl * 34) + 14;
    } else {
      T("\u0627\u06CC\u0646 \u062A\u062D\u0648\u06CC\u0644 \u0628\u0647\u200C\u0635\u0648\u0631\u062A " + IKIND[v.kind] + " \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647 \u0627\u0633\u062A.", R, ty + 20, { size: 25 });
      ty += 60;
    }
    if (v.note) {
      T("\u062A\u0648\u0636\u06CC\u062D\u0627\u062A: ", R, ty + 10, { size: 24, w: 700 });
      T(v.note, R - 120, ty + 10, { size: 24, max: W - 140 });
      ty += 50;
    }
    if (!isInv) {
      ty += 44;
      Bx(L, ty, W, 270, null, LINE);
      T("\u0628\u0631\u0631\u0633\u06CC \u0647\u0646\u06AF\u0627\u0645 \u062A\u062D\u0648\u06CC\u0644", R - 18, ty + 32, { size: 24, w: 700 });
      [["\u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u0633\u0627\u0644\u0645", R - 300], ["\u062A\u0627\u0631\u06CC\u062E\u200C\u0647\u0627 \u062E\u0648\u0627\u0646\u0627", R - 580], ["\u062A\u0639\u062F\u0627\u062F \u0645\u0637\u0627\u0628\u0642 \u0633\u0646\u062F", R - 860]].forEach(([s, xx]) => {
        Bx(xx - 30, ty + 66, 26, 26, null, INK);
        T(s, xx - 40, ty + 79, { size: 23 });
      });
      Ln(L + 14, ty + 118, R - 14, ty + 118, LINE, 1);
      T("\u062A\u0648\u0636\u06CC\u062D \u0645\u063A\u0627\u06CC\u0631\u062A \u06CC\u0627 \u0645\u0634\u06A9\u0644:", R - 18, ty + 150, { size: 23, w: 700 });
      [ty + 205, ty + 250].forEach((yy) => Ln(L + 18, yy, R - 18, yy, "#bdbdbd", 1.5));
      ty += 270;
    }
    {
      const sy = PH - 370, bw = 470, bh = 170;
      [[R - bw, v.docType === "inv" ? "\u062A\u062D\u0648\u06CC\u0644\u200C\u06AF\u06CC\u0631\u0646\u062F\u0647" : "\u062A\u062D\u0648\u06CC\u0644\u200C\u06AF\u06CC\u0631\u0646\u062F\u0647 (\u0646\u0627\u0645\u060C \u0627\u0645\u0636\u0627\u060C \u062A\u0627\u0631\u06CC\u062E)"], [L, "\u0645\u062F\u06CC\u0631 \u0641\u0631\u0648\u0634 (\u0627\u0645\u0636\u0627 \u0648 \u0645\u0647\u0631)"]].forEach(([bx, lb]) => {
        Bx(bx, sy, bw, bh, null, LINE);
        T(lb, bx + bw - 16, sy + 28, { size: 24, w: 700 });
      });
    }
    Ln(L, PH - 170, R, PH - 170, LINE, 2);
    T("\u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u062F\u0631 \u062C\u0627\u06CC \u062E\u0634\u06A9 \u0648 \u062E\u0646\u06A9 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.", PW / 2, PH - 132, { size: 22, c: MUT, al: "center" });
    T(S.name, PW / 2, PH - 84, { size: 46, w: 700, c: BR, al: "center" });
    if (S.phone) T(S.phone, PW / 2, PH - 42, { size: 22, c: MUT, al: "center" });
    Bx(0, PH - 16, PW, 16, BR);
    return cv;
  }
  function bytesFromDataUrl(u) {
    const b = atob(u.split(",")[1]);
    const a = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return a;
  }
  function makePdf(jpegs) {
    const enc = new TextEncoder(), parts = [], off = [];
    let len = 0;
    const push = (x) => {
      const b = typeof x === "string" ? enc.encode(x) : x;
      parts.push(b);
      len += b.length;
    };
    const mark = (n2) => {
      off[n2] = len;
    };
    push("%PDF-1.4\n");
    const n = jpegs.length, total = 2 + n * 3;
    mark(1);
    push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    mark(2);
    push(`2 0 obj
<< /Type /Pages /Count ${n} /Kids [${jpegs.map((_, i) => 3 + i * 3 + " 0 R").join(" ")}] >>
endobj
`);
    jpegs.forEach((j, i) => {
      const p = 3 + i * 3, c = p + 1, im = p + 2;
      mark(p);
      push(`${p} 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${c} 0 R >>
endobj
`);
      const cs = "q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
      mark(c);
      push(`${c} 0 obj
<< /Length ${cs.length} >>
stream
${cs}
endstream
endobj
`);
      mark(im);
      push(`${im} 0 obj
<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.bytes.length} >>
stream
`);
      push(j.bytes);
      push("\nendstream\nendobj\n");
    });
    const xr = len;
    push(`xref
0 ${total + 1}
0000000000 65535 f 
`);
    for (let i = 1; i <= total; i++) push(String(off[i]).padStart(10, "0") + " 00000 n \n");
    push(`trailer
<< /Size ${total + 1} /Root 1 0 R >>
startxref
${xr}
%%EOF`);
    return new Blob(parts, { type: "application/pdf" });
  }
  async function renderInv(v) {
    const cv = await drawDoc(v);
    const url = cv.toDataURL("image/jpeg", 0.92);
    state.invImg = url;
    state.invBytes = bytesFromDataUrl(url);
    state.invDim = [cv.width, cv.height];
    const im = document.getElementById("pdfimg");
    if (im) im.src = url;
  }
  async function invDb() {
    try {
      return await (window.claude && window.claude.use ? window.claude.use("db") : null);
    } catch (_) {
      return null;
    }
  }
  async function saveSet() {
    const d = await invDb();
    if (!d) {
      state.setNote = "\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0645\u0627\u06CC\u0634 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A";
      return;
    }
    try {
      await d.collection("settings").doc("main").set(state.set);
      state.setNote = "\u0630\u062E\u06CC\u0631\u0647 \u0634\u062F";
    } catch (e) {
      state.setNote = "\u0630\u062E\u06CC\u0631\u0647 \u0646\u0634\u062F: " + (e.message || e.code || "");
    }
  }
  async function invBoot() {
    const d = await invDb();
    if (!d) {
      state.setLoaded = true;
      return;
    }
    d.collection("settings").doc("main").onSnapshot((s) => {
      if (s.exists) {
        const x = s.data();
        const def = INV_DEF();
        state.set = __spreadProps(__spreadValues(__spreadValues({}, def), x), { seller: __spreadValues(__spreadValues({}, def.seller), x.seller || {}), counters: __spreadValues(__spreadValues({}, def.counters), x.counters || {}), pricePerKg: x.pricePerKg !== void 0 ? Number(x.pricePerKg) : def.pricePerKg });
      }
      if (!s.exists) saveSet();
      state.setLoaded = true;
      const ae = document.activeElement;
      if (isInvTab() && !(ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName))) render();
    }, () => {
      state.setLoaded = true;
    });
    d.collection("invoices").onSnapshot((s) => {
      state.invs = s.docs.map((x) => __spreadValues({ id: x.id }, x.data()));
      if (state.tab === "inv") render();
    }, () => {
    });
  }
  invBoot();
  function readJd(root) {
    const g = root.querySelector(".jp");
    return g ? readJ(g) : "";
  }
  function syncBuyer(d) {
    const c = getC(d.clinicId);
    if (c) d.buyer = { name: c.name || "", address: c.address || "", phone: c.phone || "", econ: c.econ || "", postal: c.postal || "" };
  }
  function updSum() {
    const d = state.invd;
    if (!d) return;
    const el = document.getElementById("ivsum");
    if (el) el.innerHTML = sumHtml(d);
  }
  function draftDoc(d, no) {
    const isInv = d.docType === "inv", priced = d.kind === "sale" || d.kind === "consign";
    const mk = (l) => {
      const t = pType(l.type), p = pPack(l.pack);
      return { type: l.type, pack: l.pack, name: t.n, packName: packName(p), unit: p.n, kg: p.kg, qty: Number(l.qty), price: priced ? linePrice(l) : 0, free: !!l.free, batch: (l.batch || "").trim() };
    };
    const dl_ = d.lines.map(mk);
    const tot = invTotals({ docType: d.docType, kind: d.kind, taxRate: state.set.tax, lines: dl_ });
    const due = priced && d.payDays > 0 ? addTo(d.date, d.payDays) : "";
    return {
      docType: d.docType,
      no,
      date: d.date,
      kind: d.kind,
      clinicId: d.clinicId && d.clinicId !== "__new" ? d.clinicId : "",
      buyer: __spreadValues({}, d.buyer),
      lines: dl_,
      payDays: priced ? d.payDays : 0,
      payCustom: !!d.payCustom,
      payNote: priced ? (d.payNote || "").trim() : "",
      due,
      note: d.note.trim(),
      taxRate: isInv ? Number(state.set.tax || 0) : 0,
      subtotal: tot.sub,
      tax: tot.tax,
      total: tot.total,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  function buildFromOrder(c, G, type, kk) {
    const ls = G.ls.map(mapOrderLine);
    if (ls.some((x) => !x)) return null;
    const k = kk || (isPF(G.d0.kind) ? "sale" : G.d0.kind), dr = newDraft(type || "del");
    dr.clinicId = c.id;
    syncBuyer(dr);
    dr.kind = k;
    dr.srcGid = G.k;
    dr.srcIds = G.ls.map((d) => d.id);
    dr.lines = ls;
    if (k !== "sample") {
      const dd = G.d0.due ? daysBetween(G.d0.date, G.d0.due) : 0;
      dr.payDays = dd;
      if (k === "consign" && !dd) dr.payNote = "\u062A\u0633\u0648\u06CC\u0647 \u0628\u0639\u062F \u0627\u0632 \u0641\u0631\u0648\u0634";
    }
    return dr;
  }
  async function createDoc() {
    const d = state.invd, isInv = d.docType === "inv", priced = d.kind === "sale" || d.kind === "consign";
    if (!d.buyer.name.trim() && d.clinicId !== "__new" && !d.clinicId) {
      toast("\u062E\u0631\u06CC\u062F\u0627\u0631 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F");
      return;
    }
    if (!d.buyer.name.trim()) {
      toast("\u0646\u0627\u0645 \u062E\u0631\u06CC\u062F\u0627\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
      return;
    }
    const lines = d.lines;
    if (!lines.length) {
      toast("\u062D\u062F\u0627\u0642\u0644 \u06CC\u06A9 \u06A9\u0627\u0644\u0627 \u0631\u0627 \xAB\u062B\u0628\u062A \u062F\u0631 \u0641\u0627\u06A9\u062A\u0648\u0631\xBB \u06A9\u0646\u06CC\u062F");
      return;
    }
    if (priced && lines.some((l) => !(linePrice(l) > 0))) {
      toast("\u0642\u06CC\u0645\u062A \u0627\u06CC\u0646 \u0645\u062D\u0635\u0648\u0644 \u062B\u0628\u062A \u0646\u0634\u062F\u0647\u061B \u0627\u0632 \xAB\u0642\u06CC\u0645\u062A\u200C\u0647\u0627 \u0648 \u0645\u0634\u062E\u0635\u0627\u062A\xBB \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
      return;
    }
    if (priced && !(d.payDays > 0) && !(d.payNote || "").trim() && (d.payCustom || d.kind === "consign")) {
      toast("\u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632 \u06CC\u0627 \u062A\u0648\u0636\u06CC\u062D \u062A\u0633\u0648\u06CC\u0647 \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F");
      return;
    }
    const db_ = await invDb();
    const no = state.set.counters[isInv ? "inv" : "del"];
    const doc = draftDoc(d, no), due = doc.due;
    if (d.clinicId === "__new") {
      const cdoc = { name: d.buyer.name.trim(), district: "", phone: d.buyer.phone, address: d.buyer.address, manager: "", status: "new", order: Date.now(), confidence: "\u062B\u0628\u062A \u0627\u0632 \u0641\u0627\u06A9\u062A\u0648\u0631", deliveries: [], econ: d.buyer.econ || "", postal: d.buyer.postal || "" };
      try {
        if (db_) {
          const ref = await db_.collection("clinics").add(cdoc);
          doc.clinicId = ref.id;
          state.clinics.push(__spreadValues({ id: ref.id }, cdoc));
        } else {
          const id = "t" + Date.now();
          state.clinics.push(__spreadValues({ id }, cdoc));
          doc.clinicId = id;
        }
      } catch (e) {
        toast("\u062B\u0628\u062A \u062E\u0631\u06CC\u062F\u0627\u0631 \u062C\u062F\u06CC\u062F \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F");
        return;
      }
    }
    const cl2 = getC(doc.clinicId);
    if (cl2 && isInv && (doc.buyer.econ && doc.buyer.econ !== cl2.econ || doc.buyer.postal && doc.buyer.postal !== cl2.postal)) await save(cl2.id, { econ: doc.buyer.econ || cl2.econ || "", postal: doc.buyer.postal || cl2.postal || "" });
    if (cl2 && d.srcGid) {
      const c = getC(doc.clinicId), no_ = docNo(doc.docType, no), ids = d.srcIds;
      await save(c.id, { deliveries: dels(c).map((x) => ids.includes(x.id) ? isInv ? __spreadValues(__spreadProps(__spreadValues({}, x), { invoiceNo: no_ }), x.kind === "proforma" ? __spreadValues({ kind: d.kind }, d.kind === "sale" ? { amount: Number(x.plannedAmount || 0) } : { settled: false }) : {}) : __spreadProps(__spreadValues({}, x), { formNo: no_ }) : x) });
    } else if (cl2) {
      const c = getC(doc.clinicId), stamp = Date.now();
      const newD = doc.lines.map((l, i) => {
        const k = d.kind;
        const dd = { id: String(stamp + i), kind: k, product: l.name + "\u060C " + l.packName, qty: l.qty, unit: l.unit, date: doc.date, invoiceNo: docNo(doc.docType, no), checks: [], payments: [], weight: l.kg * l.qty };
        if (l.batch) dd.batch = l.batch;
        if (priced) {
          if (due) dd.due = due;
          const base = l.qty * l.price;
          const amount = Math.round(isInv ? base * (1 + doc.taxRate / 100) : base);
          if (k === "sale") dd.amount = amount;
          else {
            dd.settled = false;
            dd.plannedAmount = amount;
          }
        }
        return dd;
      });
      const patch = { deliveries: [...dels(c), ...newD] };
      if (d.kind === "sale" && c.status !== "ordered") patch.status = "ordered";
      else if (d.kind !== "sale" && (c.status === "new" || !c.status)) patch.status = "sample";
      if (!c.lastVisit) patch.lastVisit = doc.date;
      await save(c.id, patch);
    }
    state.set.counters[isInv ? "inv" : "del"] = no + 1;
    try {
      if (db_) {
        const ref = await db_.collection("invoices").add(doc);
        doc.id = ref.id;
        await saveSet();
      } else doc.id = "t" + Date.now();
    } catch (e) {
      toast("\u0630\u062E\u06CC\u0631\u0647\u200C\u06CC \u0633\u0646\u062F \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F");
      return;
    }
    if (!state.invs.find((x) => x.id === doc.id)) state.invs.push(doc);
    state.invv = doc;
    state.invd = null;
    state.tab = "invview";
    render();
    window.scrollTo(0, 0);
    await renderInv(doc);
    toast("\u2713 \u0641\u0627\u06A9\u062A\u0648\u0631 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F");
  }
  async function openDoc(id) {
    const v = state.invs.find((x) => x.id === id);
    if (!v) return;
    state.invv = v;
    state.tab = "invview";
    render();
    window.scrollTo(0, 0);
    await renderInv(v);
  }
  async function pdfDownload() {
    if (!state.invBytes) {
      toast("\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0622\u0645\u0627\u062F\u0647 \u0646\u06CC\u0633\u062A");
      return;
    }
    const v = state.invv, blob = makePdf([{ bytes: state.invBytes, w: state.invDim[0], h: state.invDim[1] }]);
    const dlx = await (window.claude && window.claude.use ? window.claude.use("downloads") : null);
    if (!dlx) {
      toast("\u062F\u0627\u0646\u0644\u0648\u062F \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0645\u0627\u06CC\u0634 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A");
      return;
    }
    try {
      await dlx.save({ filename: (v.docType === "inv" ? "narenia-invoice-" : "narenia-delivery-") + (1e3 + Number(v.no) % 1e5) + ".pdf", data: blob });
      toast("\u0641\u0627\u06CC\u0644 \u0622\u0645\u0627\u062F\u0647 \u0634\u062F");
    } catch (e) {
      toast(e && e.code === "declined" ? "\u0630\u062E\u06CC\u0631\u0647 \u0644\u063A\u0648 \u0634\u062F" : "\u0630\u062E\u06CC\u0631\u0647\u200C\u06CC \u0641\u0627\u06CC\u0644 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F");
    }
  }
  document.addEventListener("change", async (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.ot) {
      const c = getC(el.dataset.cid), G = c && groupsOf(c).find((g) => g.k === el.dataset.gk);
      if (!G) return;
      const ty = el.value, kind = ty === "cash" || ty === "check" ? "sale" : ty === "presale" ? "proforma" : ty, ids = G.ls.map((d) => d.id);
      const ds = dels(c).map((d) => {
        if (!ids.includes(d.id)) return d;
        const p = d.amount != null ? Number(d.amount) : Number(d.plannedAmount || 0), n = __spreadValues({}, d);
        delete n.amount;
        delete n.plannedAmount;
        delete n.settled;
        delete n.pay;
        delete n.pre;
        delete n.due;
        n.kind = kind;
        if (ty === "presale") n.pre = 1;
        if (kind === "sale") {
          n.amount = p;
          n.pay = ty === "check" ? "check" : "cash";
        } else if (kind !== "sample") {
          n.plannedAmount = p;
          n.settled = false;
        }
        return n;
      });
      const patch = { deliveries: ds };
      if (kind === "sale" && c.status !== "ordered") patch.status = "ordered";
      await save(c.id, patch);
      toast("\u0646\u0648\u0639 \u0633\u0641\u0627\u0631\u0634 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F");
      render();
      return;
    }
    const k = el.dataset && el.dataset.or;
    if (!k || !state.ord) return;
    const o = state.ord, i = Number(el.dataset.i);
    if (k === "cid") {
      o.cid = el.value;
      return;
    }
    if (k === "type") {
      o.type = el.value;
      o.days = el.value === "consign" ? 0 : el.value === "check" ? 30 : 0;
      render();
      return;
    }
    const l = o.lines[i];
    if (!l) return;
    if (k === "tp") {
      const [a, b] = el.value.split(":").map(Number);
      l.ti = a;
      l.pi = b;
      l.price = null;
      render();
      return;
    }
    if (k === "pi") {
      l.pi = Number(el.value);
      l.price = null;
      render();
      return;
    }
  });
  document.addEventListener("input", (e) => {
    const el = e.target, k = el.dataset && el.dataset.or;
    if (!k || !state.ord) return;
    const l = state.ord.lines[Number(el.dataset.i)];
    if (!l) return;
    if (k === "qty") l.qty = el.value;
    else if (k === "price") l.price = el.value;
    else return;
    const ia = document.getElementById("ia" + el.dataset.i);
    if (ia) {
      const n = Number(l.qty) || 0;
      ia.textContent = n ? fmt(n * ordRowPrice(l)) : "";
    }
    const tt = document.getElementById("ordtot");
    if (tt) tt.innerHTML = ordTotHtml();
  });
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("button");
    if (!t || !t.dataset.act) return;
    const a = t.dataset.act;
    const d = state.invd;
    if (d && a !== "ivPrev" && a !== "fmQty" && a !== "invPdf" && a !== "invOpen" && a !== "invStart") d.prevOn = false;
    if (a === "invStart") {
      state.invd = newDraft(t.dataset.t);
      state.tab = "invnew";
      render();
      window.scrollTo(0, 0);
    } else if (a === "invFromOrder") {
      const c = getC(t.dataset.oc), G = c && groupsOf(c).find((g) => g.k === t.dataset.gk);
      if (!G) return;
      const dr = buildFromOrder(c, G, t.dataset.t, t.dataset.k);
      if (!dr) {
        toast("\u06CC\u06A9\u06CC \u0627\u0632 \u0627\u0642\u0644\u0627\u0645 \u0633\u0641\u0627\u0631\u0634 \u0634\u0646\u0627\u062E\u062A\u0647 \u0646\u0634\u062F\u061B \u0641\u0627\u06A9\u062A\u0648\u0631 \u0622\u0632\u0627\u062F \u0628\u0633\u0627\u0632");
        return;
      }
      state.invd = dr;
      state.tab = "invnew";
      render();
      window.scrollTo(0, 0);
    } else if (a === "invDirect") {
      const c = getC(t.dataset.oc), G = c && groupsOf(c).find((g) => g.k === t.dataset.gk);
      if (!G) return;
      const no = G.d0.invoiceNo || G.d0.formNo;
      if (no) {
        const v = state.invs.find((x) => docNo(x.docType, x.no) === no);
        if (v) {
          openDoc(v.id);
          return;
        }
        toast("\u0627\u06CC\u0646 \u0633\u0646\u062F \u0628\u06CC\u0631\u0648\u0646 \u0627\u0632 \u0627\u067E \u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647\u061B \xAB\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0648 \u0635\u062F\u0648\u0631 \u0645\u062C\u062F\u062F\xBB \u0631\u0627 \u0628\u0632\u0646");
        return;
      }
      const dr = buildFromOrder(c, G, t.dataset.t, t.dataset.k);
      if (!dr) {
        toast("\u06CC\u06A9\u06CC \u0627\u0632 \u0627\u0642\u0644\u0627\u0645 \u0633\u0641\u0627\u0631\u0634 \u0634\u0646\u0627\u062E\u062A\u0647 \u0646\u0634\u062F");
        return;
      }
      state.invd = dr;
      await createDoc();
    } else if (a === "invOpen") openDoc(t.dataset.iid);
    else if (a === "invPdf") pdfDownload();
    else if (a === "ivType") {
      if (d.docType === t.dataset.t) return;
      d.docType = t.dataset.t;
      if (d.docType === "inv") d.kind = "sale";
      render();
    } else if (a === "ivKind") {
      d.kind = t.dataset.k;
      render();
    } else if (a === "ivDate") {
      d.date = addDays(Number(t.dataset.off));
      render();
    } else if (a === "ivPay") {
      d.payCustom = false;
      d.payDays = Number(t.dataset.n);
      render();
    } else if (a === "ivPayC") {
      d.payCustom = true;
      d.payDays = 0;
      render();
    } else if (a === "ivCToggle") {
      d.cOpen = !d.cOpen;
      render();
      if (d.cOpen) {
        const q = document.getElementById("cq");
        if (q) q.focus();
      }
    } else if (a === "ivPickC") {
      d.clinicId = t.dataset.pc;
      d.cOpen = false;
      d.cq = "";
      syncBuyer(d);
      render();
    } else if (a === "ivNewBuyer") {
      d.clinicId = "__new";
      d.buyer = { name: "", address: "", phone: "", econ: "", postal: "" };
      render();
    } else if (a === "ivBuyerClear") {
      d.clinicId = "";
      d.cq = "";
      d.cOpen = true;
      d.buyer = { name: "", address: "", phone: "", econ: "", postal: "" };
      render();
    } else if (a === "fmQty") {
      const i = document.querySelector("[data-fm=qty]");
      d.form.qty = Math.max(1, (Number(i.value) || 0) + Number(t.dataset.d));
      i.value = d.form.qty;
    } else if (a === "fmAdd") {
      const f = d.form;
      if (!f.type || !f.pack) {
        toast("\u0645\u062D\u0635\u0648\u0644 \u0648 \u0645\u062F\u0644 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F");
        return;
      }
      if (!(Number(f.qty) > 0)) {
        toast("\u062A\u0639\u062F\u0627\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      const row = { type: f.type, pack: f.pack, qty: Number(f.qty), batch: f.batch.trim(), price: f.price, free: !!f.free };
      if ((d.kind === "sale" || d.kind === "consign") && !row.free && !(linePrice(row) > 0)) {
        toast("\u0642\u06CC\u0645\u062A \u0627\u06CC\u0646 \u0645\u062D\u0635\u0648\u0644 \u062B\u0628\u062A \u0646\u0634\u062F\u0647\u061B \u062F\u0631 \xAB\u0642\u06CC\u0645\u062A\u200C\u0647\u0627 \u0648 \u0645\u0634\u062E\u0635\u0627\u062A\xBB \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F");
        return;
      }
      if (f.edit >= 0) d.lines[f.edit] = row;
      else {
        if (d.lines.length >= MAXL) {
          toast("\u062D\u062F\u0627\u06A9\u062B\u0631 \u06F1\u06F2 \u0631\u062F\u06CC\u0641");
          return;
        }
        d.lines.push(row);
      }
      d.form = __spreadProps(__spreadValues({}, fmDef()), { type: f.type });
      render();
    } else if (a === "fmCancel") {
      d.form = fmDef();
      render();
    } else if (a === "rowEdit") {
      const l = d.lines[+t.dataset.i];
      d.form = { type: l.type, pack: l.pack, qty: l.qty, batch: l.batch || "", price: l.price || "", free: !!l.free, edit: +t.dataset.i };
      render();
      window.scrollTo(0, document.querySelector(".addbox").getBoundingClientRect().top + scrollY - 120);
    } else if (a === "rowDel") {
      d.lines.splice(+t.dataset.i, 1);
      if (d.form.edit >= 0) d.form = fmDef();
      render();
    } else if (a === "ivPrev") {
      if (!d.lines.length) {
        toast("\u0627\u0648\u0644 \u06A9\u0627\u0644\u0627 \u0631\u0627 \xAB\u062B\u0628\u062A \u062F\u0631 \u0641\u0627\u06A9\u062A\u0648\u0631\xBB \u06A9\u0646\u06CC\u062F");
        return;
      }
      if (!d.buyer.name.trim()) d.buyer = __spreadProps(__spreadValues({}, d.buyer), { name: "(\u062E\u0631\u06CC\u062F\u0627\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0634\u062F\u0647)" });
      const cv = await drawDoc(draftDoc(d, state.set.counters[d.docType === "inv" ? "inv" : "del"]));
      if (d.buyer.name === "(\u062E\u0631\u06CC\u062F\u0627\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0634\u062F\u0647)") d.buyer.name = "";
      state.prevImg = cv.toDataURL("image/jpeg", 0.85);
      d.prevOn = true;
      render();
      const el = document.getElementById("prevbox");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (a === "ivSave") createDoc();
  });
  document.addEventListener("change", async (e) => {
    const el = e.target;
    if (state.tab === "invnew" && state.invd) {
      const d = state.invd;
      if (el.dataset.fm) {
        d.form[el.dataset.fm] = el.type === "checkbox" ? el.checked : el.value;
        d.prevOn = false;
        const pb = document.getElementById("prevbox");
        if (pb) pb.remove();
        return;
      }
      if (el.closest(".jp") && el.hasAttribute("data-jp")) {
        const iso = readJ(el.closest(".jp"));
        if (iso) {
          d.date = iso;
          const fl = document.querySelector(".fld .lh b");
          if (fl) fl.textContent = fa(iso);
        }
      }
    }
    if (state.tab === "set") {
      if (el.dataset.s) {
        state.set.seller[el.dataset.s] = el.value.trim();
        await saveSet();
        render();
      } else if (el.dataset.t === "tax") {
        state.set.tax = Number(el.value) || 0;
        await saveSet();
        render();
      } else if (el.dataset.ppk) {
        state.set.pricePerKg = Number(el.value) || 0;
        await saveSet();
        render();
      }
    }
  });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (state.tab !== "invnew" || !state.invd) return;
    const d = state.invd;
    if (el.dataset.fm) {
      d.form[el.dataset.fm] = el.type === "checkbox" ? el.checked : el.value;
      const pb = document.getElementById("prevbox");
      if (pb) pb.remove();
      d.prevOn = false;
      if (el.dataset.fm === "type") {
        const f = d.form;
        if (f.pack === "bucket" && f.type.startsWith("cat")) f.pack = "bucket2";
        if (f.pack === "bucket2" && f.type.startsWith("dog")) f.pack = "bucket";
        render();
      }
      return;
    }
    if (el.dataset.b) d.buyer[el.dataset.b] = el.value;
    else if (el.dataset.v === "note") d.note = el.value;
    else if (el.dataset.v === "cq") {
      d.cq = el.value;
      const r = document.getElementById("cres");
      if (r) r.innerHTML = cresHtml(d);
    } else if (el.dataset.v === "payc") {
      d.payDays = Number(el.value) || 0;
    } else if (el.dataset.v === "paynote") {
      d.payNote = el.value;
    } else if (el.dataset.l) {
      const l = d.lines[+el.closest(".iline").dataset.li];
      l[el.dataset.l] = el.value;
      updSum();
    }
  });
}
(function() {
  var started = false;
  function $(i) {
    return document.getElementById(i);
  }
  function show(id, v) {
    var e = $(id);
    if (e) e.hidden = !v;
  }
  function showLogin(msg) {
    show("login", true);
    ["topbar", "side", "appwrap"].forEach(function(i) {
      show(i, false);
    });
    $("loginVer").textContent = "\u0646\u0633\u062E\u0647 " + APP_VERSION;
    var m = "";
    try {
      m = sessionStorage.getItem("pk_msg") || "";
      sessionStorage.removeItem("pk_msg");
    } catch (e) {
    }
    if (msg || m) {
      $("loginErr").textContent = msg || m;
    }
    if (!API_URL || /PASTE_/.test(API_URL)) $("loginErr").textContent = "\u0622\u062F\u0631\u0633 \u0633\u0631\u0648\u0631 \u0647\u0646\u0648\u0632 \u062F\u0631 config.js \u062A\u0646\u0638\u06CC\u0645 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.";
  }
  function start() {
    if (started) return;
    started = true;
    show("login", false);
    ["topbar", "side", "appwrap"].forEach(function(i) {
      show(i, true);
    });
    $("who").textContent = AUTH.user.name || AUTH.user.username;
    DB.user = AUTH.user.username;
    loadCache();
    startApp();
    setOnline(true);
    syncNow();
    setInterval(function() {
      if (!document.hidden) syncNow();
    }, 2e4);
    document.addEventListener("visibilitychange", function() {
      if (!document.hidden) syncNow();
    });
    window.addEventListener("online", function() {
      syncNow();
    });
    window.addEventListener("offline", function() {
      setOnline(false);
    });
  }
  $("loginForm").addEventListener("submit", function(ev) {
    ev.preventDefault();
    var b = $("loginBtn"), u = $("lu").value.trim(), p = $("lp").value;
    if (!u || !p) {
      $("loginErr").textContent = "\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0648 \u0631\u0645\u0632 \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633";
      return;
    }
    b.disabled = true;
    $("loginErr").textContent = "";
    api("login", { username: u, password: p }).then(function(r) {
      AUTH.token = r.token;
      AUTH.user = r.user;
      AUTH.perms = r.perms;
      try {
        LS.setItem("pk_auth", JSON.stringify({ token: r.token, user: r.user }));
      } catch (e) {
      }
      $("lp").value = "";
      start();
    }).catch(function(e) {
      $("loginErr").textContent = e.message;
      b.disabled = false;
    });
  });
  $("logoutBtn").addEventListener("click", function() {
    LS.removeItem("pk_auth");
    LS.removeItem("pk_cache");
    location.reload();
  });
  var saved = null;
  try {
    saved = JSON.parse(LS.getItem("pk_auth") || "null");
  } catch (e) {
  }
  if (saved && saved.token) {
    AUTH.token = saved.token;
    AUTH.user = saved.user;
    api("me").then(function(r) {
      AUTH.user = r.user;
      AUTH.perms = r.perms;
      try {
        LS.setItem("pk_auth", JSON.stringify({ token: AUTH.token, user: AUTH.user }));
      } catch (e) {
      }
      start();
    }).catch(function(e) {
      if (e.code === "network" && AUTH.user) start();
      else if (e.code !== "auth") showLogin(e.message);
    });
  } else showLogin();
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function() {
      navigator.serviceWorker.register("sw.js").catch(function() {
      });
    });
  }
})();
