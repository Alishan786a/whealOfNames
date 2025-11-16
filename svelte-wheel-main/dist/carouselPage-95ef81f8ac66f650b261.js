(self["webpackChunkwheel_spinner"] = self["webpackChunkwheel_spinner"] || []).push([["carouselPage"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/carouseldialog.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/carouseldialog.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      carouselDialogVisible: false,
      savedCarousel: {},
      forceUpdateVariable: 0,
      type: "",
      html: "",
      pollTitle: "",
      pollPrompt: "",
      pollOptions: [],
      voteMessage: ""
    };
  },
  methods: {
    show: function show(carousel) {
      this.type = carousel.type;
      this.html = carousel.html;
      this.pollTitle = carousel.pollTitle;
      this.pollPrompt = carousel.pollPrompt;
      this.pollOptions = carousel.pollOptions || [];
      this.voteMessage = carousel.voteMessage;
      this.savedCarousel = carousel;
      this.carouselDialogVisible = true;
    },
    hide: function hide() {
      this.carouselDialogVisible = false;
    },
    addPollOption: function addPollOption() {
      this.pollOptions.push("");
    },
    removePollOption: function removePollOption(index) {
      this.pollOptions.splice(index, 1);
    },
    saveCarousel: function saveCarousel() {
      Object.assign(this.savedCarousel, {
        type: this.type,
        html: this.html,
        pollTitle: this.pollTitle,
        pollPrompt: this.pollPrompt,
        pollOptions: this.pollOptions,
        voteMessage: this.voteMessage
      });
      this.hide();
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=script&lang=js":
/*!****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=script&lang=js ***!
  \****************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Util_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Util.js */ "./static/Util.js");
/* harmony import */ var _Firebase_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Firebase.js */ "./static/Firebase.js");
/* harmony import */ var _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ServerFunctions.js */ "./static/ServerFunctions.js");
/* harmony import */ var _carouseldialog_vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../carouseldialog.vue */ "./static/carouseldialog.vue");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }





/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    carouseldialog: _carouseldialog_vue__WEBPACK_IMPORTED_MODULE_3__["default"]
  },
  data: function data() {
    return {
      toolbarBrand: window.location.host,
      votedInPoll: false,
      shownSlide: 0,
      carousels: [],
      forceRefreshVariable: 0
    };
  },
  computed: _objectSpread({}, (0,vuex__WEBPACK_IMPORTED_MODULE_4__.mapGetters)(['darkMode'])),
  watch: {
    darkMode: function darkMode() {
      _Util_js__WEBPACK_IMPORTED_MODULE_0__.updateColorStyles(this.darkMode, '#000', '#FFF');
    }
  },
  mounted: function mounted() {
    var _this = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.loadLibraries();
            _this.$store.dispatch('loadPreferences');
            _context.n = 1;
            return _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_2__.getCarousels();
          case 1:
            _this.carousels = _context.v;
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }))();
  },
  methods: {
    startWaitAnimation: function startWaitAnimation() {
      this.waitAnimation = this.$buefy.loading.open({
        container: null
      });
    },
    stopWaitAnimation: function stopWaitAnimation() {
      this.waitAnimation.close();
    },
    openCarouselDialog: function openCarouselDialog(carousel) {
      this.$refs.carouseldialog.show(carousel);
    },
    createNewSlide: function createNewSlide() {
      this.carousels.push({
        type: 'html',
        html: '',
        pollTitle: '',
        pollPrompt: '',
        pollOptions: [],
        voteMessage: ''
      });
      this.openCarouselDialog(this.carousels[this.carousels.length - 1]);
    },
    moveSlideLeft: function moveSlideLeft(index) {
      var temp = this.carousels[index - 1];
      this.carousels[index - 1] = this.carousels[index];
      this.carousels[index] = temp;
      this.forceRefreshVariable++;
    },
    moveSlideRight: function moveSlideRight(index) {
      var temp = this.carousels[index + 1];
      this.carousels[index + 1] = this.carousels[index];
      this.carousels[index] = temp;
      this.forceRefreshVariable++;
    },
    deleteSlide: function deleteSlide(index) {
      var _this2 = this;
      this.$buefy.dialog.confirm({
        message: 'Delete slide?',
        confirmText: 'Delete',
        type: 'is-danger',
        onConfirm: function onConfirm() {
          return _this2.carousels.splice(index, 1);
        }
      });
    },
    updateDatabase: function updateDatabase() {
      var _this3 = this;
      this.$buefy.dialog.confirm({
        message: 'Upload carousel to database?',
        confirmText: 'Upload',
        type: 'is-warning',
        onConfirm: function () {
          var _onConfirm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
            var _t;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  _context2.p = 0;
                  _context2.n = 1;
                  return _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.saveCarousel(_this3.carousels);
                case 1:
                  _context2.n = 2;
                  return _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_2__.getCarousels();
                case 2:
                  _this3.carousels = _context2.v;
                  _context2.n = 4;
                  break;
                case 3:
                  _context2.p = 3;
                  _t = _context2.v;
                  _this3.$buefy.dialog.alert({
                    title: 'Error',
                    message: _t,
                    type: 'is-danger',
                    hasIcon: true,
                    icon: 'times-circle',
                    iconPack: 'fa',
                    ariaRole: 'alertdialog',
                    ariaModal: true
                  });
                case 4:
                  return _context2.a(2);
              }
            }, _callee2, null, [[0, 3]]);
          }));
          function onConfirm() {
            return _onConfirm.apply(this, arguments);
          }
          return onConfirm;
        }()
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/carouseldialog.vue?vue&type=template&id=5a822b4b":
/*!***********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/carouseldialog.vue?vue&type=template&id=5a822b4b ***!
  \***********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", [_c("b-modal", {
    attrs: {
      active: _vm.carouselDialogVisible
    },
    on: {
      "update:active": function updateActive($event) {
        _vm.carouselDialogVisible = $event;
      }
    }
  }, [_c("div", {
    staticClass: "modal-card",
    staticStyle: {
      width: "auto"
    }
  }, [_c("header", {
    staticClass: "modal-card-head"
  }, [_c("p", {
    staticClass: "modal-card-title"
  }, [_c("i", {
    staticClass: "fa fa-pen"
  }), _vm._v(" Edit carousel\n        ")])]), _vm._v(" "), _c("section", {
    staticClass: "modal-card-body can-go-dark"
  }, [_c("b-select", {
    staticStyle: {
      "margin-bottom": "10px"
    },
    model: {
      value: _vm.type,
      callback: function callback($$v) {
        _vm.type = $$v;
      },
      expression: "type"
    }
  }, [_c("option", {
    attrs: {
      value: "html"
    }
  }, [_vm._v("\n            HTML\n          ")]), _vm._v(" "), _c("option", {
    attrs: {
      value: "poll"
    }
  }, [_vm._v("\n            Poll\n          ")])]), _vm._v(" "), _vm.type == "html" ? _c("div", [_c("b-field", {
    attrs: {
      label: "HTML",
      "label-position": "on-border"
    }
  }, [_c("b-input", {
    attrs: {
      type: "textarea"
    },
    model: {
      value: _vm.html,
      callback: function callback($$v) {
        _vm.html = $$v;
      },
      expression: "html"
    }
  })], 1)], 1) : _vm._e(), _vm._v(" "), _vm.type == "poll" ? _c("div", [_c("b-field", {
    attrs: {
      label: "Title",
      "label-position": "on-border"
    }
  }, [_c("b-input", {
    model: {
      value: _vm.pollTitle,
      callback: function callback($$v) {
        _vm.pollTitle = $$v;
      },
      expression: "pollTitle"
    }
  })], 1), _vm._v(" "), _c("b-field", {
    attrs: {
      label: "Prompt",
      "label-position": "on-border"
    }
  }, [_c("b-input", {
    model: {
      value: _vm.pollPrompt,
      callback: function callback($$v) {
        _vm.pollPrompt = $$v;
      },
      expression: "pollPrompt"
    }
  })], 1), _vm._v(" "), _c("b-field", {
    attrs: {
      label: "Post-vote message",
      "label-position": "on-border"
    }
  }, [_c("b-input", {
    model: {
      value: _vm.voteMessage,
      callback: function callback($$v) {
        _vm.voteMessage = $$v;
      },
      expression: "voteMessage"
    }
  })], 1), _vm._v(" "), _vm._l(_vm.pollOptions, function (option, i) {
    return _c("b-input", {
      key: i,
      attrs: {
        "icon-right": "close-circle",
        "icon-right-clickable": ""
      },
      on: {
        "icon-right-click": function iconRightClick($event) {
          return _vm.removePollOption(i);
        }
      },
      model: {
        value: _vm.pollOptions[i],
        callback: function callback($$v) {
          _vm.$set(_vm.pollOptions, i, $$v);
        },
        expression: "pollOptions[i]"
      }
    });
  }), _vm._v(" "), _c("b-button", {
    on: {
      click: function click($event) {
        return _vm.addPollOption();
      }
    }
  }, [_c("i", {
    staticClass: "fa fa-plus"
  })])], 2) : _vm._e()], 1), _vm._v(" "), _c("footer", {
    staticClass: "modal-card-foot",
    staticStyle: {
      "justify-content": "flex-end"
    }
  }, [_c("b-button", {
    on: {
      click: function click($event) {
        return _vm.hide();
      }
    }
  }, [_vm._v("\n          Cancel\n        ")]), _vm._v(" "), _c("b-button", {
    attrs: {
      type: "is-primary"
    },
    on: {
      click: function click($event) {
        return _vm.saveCarousel();
      }
    }
  }, [_vm._v("\n          Save\n        ")])], 1)])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=template&id=42f4a69d":
/*!***************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=template&id=42f4a69d ***!
  \***************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("span", [_c("b-navbar", {
    staticStyle: {
      "box-shadow": "0 3px 3px 0 lightgrey"
    },
    attrs: {
      type: "is-info"
    }
  }, [_c("template", {
    slot: "brand"
  }, [_c("b-navbar-item", {
    staticStyle: {
      "font-size": "24px"
    },
    on: {
      click: function click($event) {
        return _vm.$router.push("/");
      }
    }
  }, [_vm._v("\n        " + _vm._s(_vm.toolbarBrand) + "\n      ")])], 1), _vm._v(" "), _c("template", {
    slot: "start"
  }, [_c("b-taglist", {
    attrs: {
      attached: ""
    }
  }, [_c("b-tag", {
    attrs: {
      type: "is-warning"
    }
  }, [_vm._v("\n          Admin\n        ")]), _vm._v(" "), _c("b-tag", {
    attrs: {
      type: "is-dark"
    }
  }, [_vm._v("\n          Carousel\n        ")])], 1)], 1), _vm._v(" "), _c("template", {
    slot: "end"
  }, [_c("b-navbar-item", {
    on: {
      click: function click($event) {
        return _vm.$store.commit("toggleDarkMode");
      }
    }
  }, [_c("i", {
    staticClass: "far fa-moon"
  }), _vm._v(" Dark mode\n      ")])], 1)], 2), _vm._v(" "), _c("section", {
    staticClass: "section",
    staticStyle: {
      "padding-top": "1rem",
      "padding-bottom": "0",
      "font-family": "Quicksand"
    }
  }, [_c("div", {
    key: _vm.forceRefreshVariable,
    staticClass: "columns"
  }, _vm._l(_vm.carousels, function (carousel, i) {
    return _c("div", {
      key: i,
      staticClass: "column is-3"
    }, [_c("div", {
      staticClass: "card can-go-dark",
      staticStyle: {
        "margin-top": "10px",
        "margin-bottom": "10px"
      }
    }, [_c("div", {
      staticClass: "card-content",
      staticStyle: {
        padding: "10px"
      }
    }, [_c("div", {
      staticClass: "content"
    }, [_c("b-carousel", {
      attrs: {
        arrow: false,
        "pause-info": false
      },
      model: {
        value: _vm.shownSlide,
        callback: function callback($$v) {
          _vm.shownSlide = $$v;
        },
        expression: "shownSlide"
      }
    }, [_c("b-carousel-item", {
      staticStyle: {
        height: "150px"
      }
    }, [_c("section", {
      staticClass: "is-medium is-white"
    }, [carousel.type == "html" ? _c("div", {
      staticClass: "has-text-centered"
    }, [_c("span", {
      domProps: {
        innerHTML: _vm._s(carousel.html)
      }
    })]) : _vm._e(), _vm._v(" "), carousel.type == "poll" ? _c("div", {
      staticClass: "has-text-centered"
    }, [!_vm.votedInPoll ? _c("div", [_c("p", [_vm._v("\n                          " + _vm._s(carousel.pollPrompt) + "\n                        ")]), _vm._v(" "), _vm._l(carousel.pollOptions, function (option, j) {
      return _c("b-button", {
        key: j,
        attrs: {
          type: "is-primary",
          size: "is-small",
          outlined: ""
        }
      }, [_vm._v("\n                          " + _vm._s(option) + "\n                        ")]);
    })], 2) : _c("div", [_c("p", [_vm._v("\n                          " + _vm._s(carousel.voteMessage) + "\n                        ")])])]) : _vm._e()])])], 1)], 1)])]), _vm._v(" "), _c("div", {
      staticStyle: {
        display: "flex"
      }
    }, [_c("div", {
      staticStyle: {
        flex: "1",
        display: "flex",
        "justify-content": "left",
        "margin-right": "20px"
      }
    }, [i > 0 ? _c("b-button", {
      staticStyle: {
        width: "100%"
      },
      on: {
        click: function click($event) {
          return _vm.moveSlideLeft(i);
        }
      }
    }, [_c("i", {
      staticClass: "fa fa-arrow-left"
    })]) : _vm._e()], 1), _vm._v(" "), _c("div", {
      staticStyle: {
        flex: "1",
        display: "flex",
        "justify-content": "center",
        "margin-right": "20px"
      }
    }, [_c("b-button", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        type: "is-primary",
        outlined: ""
      },
      on: {
        click: function click($event) {
          return _vm.openCarouselDialog(_vm.carousels[i]);
        }
      }
    }, [_c("i", {
      staticClass: "fa fa-pen"
    })])], 1), _vm._v(" "), _c("div", {
      staticStyle: {
        flex: "1",
        display: "flex",
        "justify-content": "center",
        "margin-right": "20px"
      }
    }, [_c("b-button", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        type: "is-danger",
        outlined: ""
      },
      on: {
        click: function click($event) {
          return _vm.deleteSlide(i);
        }
      }
    }, [_c("i", {
      staticClass: "fa fa-trash"
    })])], 1), _vm._v(" "), _c("div", {
      staticStyle: {
        flex: "1",
        display: "flex",
        "justify-content": "right"
      }
    }, [i < _vm.carousels.length - 1 ? _c("b-button", {
      staticStyle: {
        width: "100%"
      },
      on: {
        click: function click($event) {
          return _vm.moveSlideRight(i);
        }
      }
    }, [_c("i", {
      staticClass: "fa fa-arrow-right"
    })]) : _vm._e()], 1)])]);
  }), 0), _vm._v(" "), _c("div", {
    attrs: {
      align: "center"
    }
  }, [_c("b-button", {
    staticStyle: {
      width: "8%",
      "margin-top": "30px",
      "margin-right": "100px"
    },
    attrs: {
      type: "is-success",
      outlined: ""
    },
    on: {
      click: function click($event) {
        return _vm.createNewSlide();
      }
    }
  }, [_c("i", {
    staticClass: "fa fa-plus"
  })]), _vm._v(" "), _c("b-button", {
    staticStyle: {
      width: "8%",
      "margin-top": "30px"
    },
    attrs: {
      type: "is-warning",
      outlined: ""
    },
    on: {
      click: function click($event) {
        return _vm.updateDatabase();
      }
    }
  }, [_c("i", {
    staticClass: "fas fa-cloud-upload-alt"
  })])], 1)]), _vm._v(" "), _c("carouseldialog", {
    ref: "carouseldialog"
  })], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function() {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./static/carouseldialog.vue":
/*!***********************************!*\
  !*** ./static/carouseldialog.vue ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _carouseldialog_vue_vue_type_template_id_5a822b4b__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./carouseldialog.vue?vue&type=template&id=5a822b4b */ "./static/carouseldialog.vue?vue&type=template&id=5a822b4b");
/* harmony import */ var _carouseldialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./carouseldialog.vue?vue&type=script&lang=js */ "./static/carouseldialog.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _carouseldialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _carouseldialog_vue_vue_type_template_id_5a822b4b__WEBPACK_IMPORTED_MODULE_0__.render,
  _carouseldialog_vue_vue_type_template_id_5a822b4b__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/carouseldialog.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/carouseldialog.vue?vue&type=script&lang=js":
/*!***********************************************************!*\
  !*** ./static/carouseldialog.vue?vue&type=script&lang=js ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_carouseldialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./carouseldialog.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/carouseldialog.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_carouseldialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/carouseldialog.vue?vue&type=template&id=5a822b4b":
/*!*****************************************************************!*\
  !*** ./static/carouseldialog.vue?vue&type=template&id=5a822b4b ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_carouseldialog_vue_vue_type_template_id_5a822b4b__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_carouseldialog_vue_vue_type_template_id_5a822b4b__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_carouseldialog_vue_vue_type_template_id_5a822b4b__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./carouseldialog.vue?vue&type=template&id=5a822b4b */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/carouseldialog.vue?vue&type=template&id=5a822b4b");


/***/ }),

/***/ "./static/pages/carouselPage.vue":
/*!***************************************!*\
  !*** ./static/pages/carouselPage.vue ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _carouselPage_vue_vue_type_template_id_42f4a69d__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./carouselPage.vue?vue&type=template&id=42f4a69d */ "./static/pages/carouselPage.vue?vue&type=template&id=42f4a69d");
/* harmony import */ var _carouselPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./carouselPage.vue?vue&type=script&lang=js */ "./static/pages/carouselPage.vue?vue&type=script&lang=js");
/* harmony import */ var _carouselPage_vue_vue_type_style_index_0_id_42f4a69d_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css */ "./static/pages/carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");



;


/* normalize component */

var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _carouselPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _carouselPage_vue_vue_type_template_id_42f4a69d__WEBPACK_IMPORTED_MODULE_0__.render,
  _carouselPage_vue_vue_type_template_id_42f4a69d__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/pages/carouselPage.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/pages/carouselPage.vue?vue&type=script&lang=js":
/*!***************************************************************!*\
  !*** ./static/pages/carouselPage.vue?vue&type=script&lang=js ***!
  \***************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./carouselPage.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/pages/carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css":
/*!***********************************************************************************!*\
  !*** ./static/pages/carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css ***!
  \***********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_style_index_0_id_42f4a69d_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/mini-css-extract-plugin/dist/loader.js!../../node_modules/css-loader/dist/cjs.js!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css */ "./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=style&index=0&id=42f4a69d&lang=css");
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_style_index_0_id_42f4a69d_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_style_index_0_id_42f4a69d_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_style_index_0_id_42f4a69d_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = function(key) { return _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_style_index_0_id_42f4a69d_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }.bind(0, __WEBPACK_IMPORT_KEY__)
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);


/***/ }),

/***/ "./static/pages/carouselPage.vue?vue&type=template&id=42f4a69d":
/*!*********************************************************************!*\
  !*** ./static/pages/carouselPage.vue?vue&type=template&id=42f4a69d ***!
  \*********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_template_id_42f4a69d__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_template_id_42f4a69d__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_carouselPage_vue_vue_type_template_id_42f4a69d__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./carouselPage.vue?vue&type=template&id=42f4a69d */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/carouselPage.vue?vue&type=template&id=42f4a69d");


/***/ })

}]);
//# sourceMappingURL=carouselPage-95ef81f8ac66f650b261.js.map