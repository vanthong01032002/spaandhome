/* Validation form */
validateForm("validation-contact");
validateForm("validation-newsletter");
validateForm("validation-cart");
// validateForm('validation-user');

/* Load name input file */
NN_FRAMEWORK.loadNameInputFile = function () {
  if (isExist($(".custom-file input[type=file]"))) {
    $("body").on("change", ".custom-file input[type=file]", function () {
      var fileName = $(this).val();
      fileName = fileName.substr(
        fileName.lastIndexOf("\\") + 1,
        fileName.length
      );
      $(this).siblings("label").html(fileName);
    });
  }
};

/* Back to top */
NN_FRAMEWORK.GoTop = function () {
  $(window).scroll(function () {
    if (!$(".scrollToTop").length)
      $("body").append('<div class="scrollToTop"><svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.5 29H39.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M29 18.5L39.5 29L29 39.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>');
    if ($(this).scrollTop() > 100) {
      $(".scrollToTop").fadeIn();
    }
    else {
      $(".scrollToTop").fadeOut();
    }
  });

  $("body").on("click", ".scrollToTop", function () {
    $("html, body").animate({ scrollTop: 0 }, 0);
    return false;
  });
};

/* Menu */
NN_FRAMEWORK.Menu = function () {
  if (isExist($(".plus-nClick"))) {
    $(document).on("click", ".plus-nClick", function (e) {
      e.preventDefault();
      e.stopPropagation();

      var $currentLi = $(this).closest("li.has-submenu");
      $currentLi.toggleClass("opened");
      $currentLi.children("ul").slideToggle(200);
    });

    $("li.has-submenu").each(function () {
      var $li = $(this);
      var $ul = $li.children("ul");

      if (!isExist($ul)) {
        $li.find("> a .plus-nClick").remove();
      }

      if ($li.hasClass("opened")) {
        $ul.show();
      }
    });
  }

  if (isExist($(".menu_lvl"))) {
    $(".menu_lvl > ul > li").hover(function () {
      var vitri = $(this).position().top;
      $(this).find(".menu_lvl").css({ top: vitri + "px" });
    });
  }

  if (isExist($(".menu"))) {
    $(window).scroll(function () {
      if ($(this).scrollTop() > 0) {
        $(".menu").addClass("menu_fix");
      } else {
        $(".menu").removeClass("menu_fix");
      }
    });
  }

  /* Menu remove empty ul */
  if (isExist($(".menu"))) {
    $(".menu ul li a").each(function () {
      $this = $(this);

      if (!isExist($this.next("ul").find("li"))) {
        $this.next("ul").remove();
        $this.removeClass("has-child");
      }
    });
  }

  /* Menu mobile */
  var menu_mobi = $("ul.menu_desktop").html();
  $(".load-menu").each(function () {
    $(this).append("<ul>" + menu_mobi + "</ul>");
  });
  $(".load-menu ul li").removeClass("menu_dmsp");

  $(".menu_mobi_add ul li").each(function (index, element) {
    if ($(this).children("div").children("ul").children("li").length > 0) {
      $(this).children("a").append('<i class="fas fa-chevron-right"></i>');
    }
  });
  $(".menu_mobi_add ul li a i").click(function () {
    if ($(this).parent("a").hasClass("active2")) {
      $(this).parent("a").removeClass("active2");
      if (
        $(this).parent("a").parent("li").children("div").children("ul").children("li").length > 0
      ) {
        $(this).parent("a").parent("li").children("div").children("ul").hide(300);
        return false;
      }
    } else {
      $(this).parent("a").addClass("active2");
      if ($(this).parents("li").children("div").children("ul").children("li").length > 0) {
        $(".menu_m ul li ul").hide(0);
        $(this).parents("li").children("div").children("ul").show(300);
        return false;
      }
    }
  });

  $(".icon_menu_mobi,.close_menu,.menu_baophu,#mmenu_trigger").click(function () {
    if ($(".menu_mobi_add").hasClass("menu_mobi_active")) {
      $(".menu_mobi_add").removeClass("menu_mobi_active");
      $(".menu_baophu").fadeOut(300);
    } else {
      $(".menu_mobi_add").addClass("menu_mobi_active");
      $(".menu_baophu").fadeIn(300);
    }
    return false;
  });
}

/* Popup */
NN_FRAMEWORK.Popup = function () {
  if (isExist($("#popup"))) {
    validateForm("validation-popup");
    $("#popup").modal("show");
  }
};

/* Wow */
NN_FRAMEWORK.Wows = function () {
  new WOW().init();
};

/* Search */
NN_FRAMEWORK.Search = function () {
  if (isExist($('.icon-search'))) {
    $('.icon-search').click(function () {
      if ($(this).hasClass('active')) {
        $(this).removeClass('active');
        $('.search-grid').stop(true, true).animate({ opacity: '0', width: '0px' }, 200);
      } else {
        $(this).addClass('active');
        $('.search-grid').stop(true, true).animate({ opacity: '1', width: '230px' }, 200);
      }
      document.getElementById($(this).next().find('input').attr('id')).focus();
      $('.icon-search i').toggleClass('fa fa-search fa fa-times');
    });
  }

  if (isExist($(".search-auto"))) {
    $(".show-search").hide();
    $(".search-auto").keyup(function () {
      $keyword = $(this).val();
      if ($keyword.length >= 2) {
        $.get("tim-kiem-goi-y?keyword=" + $keyword, function (data) {
          if (data) {
            $(".show-search").show();
            $(".show-search").html(data);
          }
        });
      }
    });
  }
};

NN_FRAMEWORK.SwiperData = function (obj) {
  if (!isExist(obj)) return false;
  var name = obj.attr("data-swiper-name") || "swiper";
  var thumbs = obj.attr("data-swiper-thumbs");
  var more = obj.attr("data-swiper");

  if (more && more.search("|") >= 0) {
    more = more.split("|");
    var on = more.reduce((a, b) => {
      if (b.search("{") < 0) {
        var c = {
          [b.split(":")[0]]: useStrict(b.split(":")[1]),
        };
      } else {
        const b1 = String(b.split(":", 1));
        const b2 = useStrict(
          b.slice(String(b.split(":", 1)).length + 1).trim()
        );
        var c = {
          [b1]: b2,
        };
      }
      return Object.assign({}, a, c);
    }, {});
  } else {
    on = "";
  }
  if (thumbs) {
    on.thumbs = { swiper: window[thumbs] };
  }

  window[name] = new Swiper(obj[0], on);

  if (window[name].passedParams.breakpoints) {
    if (window[name].params.direction == "vertical") {
      const entries = Object.entries(window[name].passedParams.breakpoints);
      function setHeight() {
        var height = obj.find(".item").outerHeight();
        var countItem = obj.find(".item").length;
        entries.forEach((v) => {
          var Breakpoint = v[0] > 0 ? v[0] : 0;
          if (Breakpoint > 0 && Breakpoint == window[name].currentBreakpoint) {
            var items =
              v[1].slidesPerView != undefined ? v[1].slidesPerView : 0;
            var margin = v[1].spaceBetween != undefined ? v[1].spaceBetween : 0;
          } else if (window[name].currentBreakpoint == "max") {
            var items = window[name].passedParams.slidesPerView;
            var margin = window[name].passedParams.spaceBetween;
          }
          if (window[name].params.direction == "vertical") {
            if (countItem < items) {
              obj.css({
                height: height * countItem + (countItem - 1) * margin,
              });
              obj.find(".swiper-slide").addClass("h-auto");
            } else {
              obj.css({
                height: height * items + (items - 1) * margin,
              });
            }
            window[name].update();
          } else {
            obj.css({ height: "" });
            window[name].update();
          }
        });
      }
      setHeight();
      $(window).resize(setHeight());
    }
  } else {
    if (window[name].params.direction == "vertical") {
      function setHeight() {
        var height = obj.find(".item").outerHeight();
        var countItem = obj.find(".item").length;
        var items = window[name].passedParams.slidesPerView;
        var margin = window[name].passedParams.spaceBetween;
        if (countItem < items) {
          obj.css({
            height: height * countItem + (countItem - 1) * margin,
          });
          obj.find(".swiper-slide").addClass("h-auto");
        } else {
          obj.css({ height: height * items + (items - 1) * margin });
        }
        window[name].update();
      }
      setHeight();
      $(window).resize(setHeight());
    }
  }
  return window[name];
};

/* Swiper */
NN_FRAMEWORK.Swiper = function () {
  if (isExist($(".swiper-auto"))) {
    $(".swiper-auto[data-swiper-name]").each(function () {
      NN_FRAMEWORK.SwiperData($(this));
    });
    $(".swiper-auto:not([data-swiper-name])").each(function () {
      NN_FRAMEWORK.SwiperData($(this));
    });
  }
};

NN_FRAMEWORK.Api = function () {
  if (isExist($(".myPaging"))) {
    $(document).on("click", ".myPaging .tab", async function (event) {
      event.preventDefault();

      const $this = $(this);
      if ($this.hasClass("active")) return;

      $this.parents(".myPaging").find(".tab").removeClass("active");
      $this.addClass("active");
      const url = $this.data("url");
      const table = $this.data("table");
      const type = $this.data("type");
      const eshow = $this.data("eshow");
      const per_page = $this.data("perpage");
      const id_list = $this.data("list");
      const id_cat = $this.data("cat");
      const status = $this.data("status");
      const format = $this.data("format");
      try {
        $.ajax({
          url: url,
          type: 'GET',
          data: {
            table_select: table,
            type_select: type,
            el_show: eshow,
            per_page: per_page,
            id_list: id_list,
            id_cat: id_cat,
            status: status,
            format: format
          },
          success: function (result) {
            $("." + eshow).html(result);
            if (format == "splide") {
              NN_FRAMEWORK.Splide();
            }
          }
        });
      } catch (err) {
        console.error("Lỗi khi fetch dữ liệu:", err);
      }
    });

    $(".myPaging").each(function () {
      const $container = $(this);
      setTimeout(function () {
        $container.find(".tab").first().trigger("click");
      }, 1000);
    });

    // Nếu muốn scroll về vị trí
    // $(document).on('click', '.page-link', function (event) {
    //     $('html, body').animate({
    //         scrollTop: $('.myPaging').offset().top,
    //     }, 0);
    // });
  }

  // if (isExist($(".load-product"))) {
  //   $(".load-product").each(function () {
  //     var thisClass = $(this);
  //     var url = thisClass.data("url");
  //     var type = thisClass.data("type");
  //     var list = thisClass.data("list");
  //     var id = thisClass.find(".title-cat-main .active").data("id");
  //     var show = "paging-product-" + list;
  //     loadPaging(url + "?type=" + type + "&num=8" + "&list=" + list + "&id=" + id, show);
  //   });

  //   $(".title-cat-main span").click(function (e) {
  //     $(this).parents(".title-cat-main").find("span").removeClass("active");
  //     $(this).addClass("active");
  //     var thisClass = $(this).parents(".load-product");
  //     var url = thisClass.data("url");
  //     var type = thisClass.data("type");
  //     var list = thisClass.data("list");
  //     var id = thisClass.find(".title-cat-main .active").data("id");
  //     var show = "paging-product-" + list;
  //     loadPaging(
  //       url + "?type=" + type + "&num=8" + "&list=" + list + "&id=" + id,
  //       show
  //     );
  //   });
  // }

  if (isExist($(".item-search"))) {
    $(".item-search input").click(function () {
      Filter();
    });
  }

  if (isExist($(".sort-select-main"))) {
    $(".sort-select-main p a").click(function () {
      $(".sort-select-main p a").removeClass("check");
      $(this).addClass("check");
      Filter();
    });
  }

  $(".filter").click(function (e) {
    $(".left-product").toggleClass("show");
  });
  TextSort();
};

NN_FRAMEWORK.Main = function () {
  var imgElements = document.querySelectorAll("img");
  imgElements.forEach(function (img) {
    if (!img.hasAttribute("alt")) {
      img.alt = WEBSITE_NAME;
    }
  });

  var anchorElements = document.querySelectorAll("a");
  anchorElements.forEach(function (anchor) {
    if (!anchor.hasAttribute("aria-label")) {
      anchor.setAttribute("aria-label", WEBSITE_NAME); // Thêm thuộc tính aria-label
    }
  });

  $(window).bind("load", function () {
    $(".peShiner").each(function () {
      var _id = $(this).data("id");
      var api = $(".peShiner-" + _id).peShiner({
        api: true,
        paused: true,
        reverse: true,
        repeat: 1,
        color: "monoHL", // fire,fireHL,lime,limeHL,ocean,oceanHL,purple,purpleHL,sepia,sepiaHL,mono,monoHL,steel,white,black,red,redHL,green,greenHL,blue,blueHL
      });
      api.resume();
    });
  });

  Fancybox.bind("[data-fancybox]", {});

  $(".content-main table").each(function () {
    if (!$(this).parent().hasClass("table-responsive")) {
      $(this).before('<div class="table-responsive"></div>');
      $(this).prev(".table-responsive").append($(this));
    }
  });

  $('.content-main img').each(function () {
    const $img = $(this);
    const src = $img.attr('src');
    const $parent = $img.parent();

    if (!$parent.is('a')) {
      $img.wrap(`<a data-fancybox href="${src}"></a>`);
    } else {
      $parent.attr({
        'data-fancybox': '',
        'href': src
      });
    }
  });

  if (isExist($(".toolbar"))) {
    $(".footer-wrap").css({ paddingBottom: $(".toolbar").innerHeight() });
  }
};

NN_FRAMEWORK.Img = function () {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    const handleImageLoad = () => {
      const width = img.clientWidth;
      const height = img.clientHeight;
      const hw = img.getAttribute("width");
      if (width > 0 && height > 0 && !hw) {
        img.setAttribute("width", width);
        img.setAttribute("height", height);
      }
    };

    img.addEventListener("load", handleImageLoad);
    if (img.complete) {
      handleImageLoad();
    }
  });
};
NN_FRAMEWORK.FormStuff = function () {
  initSumoselect();
  $("form").on("submit", function (e) {
    var $form = $(this);
    var isValid = true;

    $form.find(".sumoselect").each(function () {
      var val = $(this).val();
      var $sumoWrap = $(this).closest(".SumoSelect");
      var $feedback = $(this)
        .parents(".form-group-select")
        .find(".invalid-feedback");

      if (val == "0" || val === null || val === "") {
        $sumoWrap.addClass("error");
        $feedback.show();
        isValid = false;
      } else {
        $sumoWrap.removeClass("error");
        $feedback.hide();
      }
    });

    if (!isValid) {
      e.preventDefault();
      e.stopPropagation();
    }

    $form.addClass("was-validated");
  });

  $("body").on("click", ".show-password", function () {
    if ($(this).hasClass("active")) {
      $(this).removeClass("active");
      $(this).parents(".input-user").find("#password").attr("type", "password");
    } else {
      $(this).addClass("active");
      $(this).parents(".input-user").find("#password").attr("type", "text");
    }
    $(this).find("i").toggleClass("fas fa-eye fas fa-eye-slash");
  });

  reloadTextarea();
};

NN_FRAMEWORK.AOS = function () {
  function onElementHeightChange(elm, callback) {
    var lastHeight = elm.clientHeight;
    var newHeight;
    (function run() {
      newHeight = elm.clientHeight;
      if (lastHeight !== newHeight) callback();
      lastHeight = newHeight;
      if (elm.onElementHeightChangeTimer) {
        clearTimeout(elm.onElementHeightChangeTimer);
      }
      elm.onElementHeightChangeTimer = setTimeout(run, 500);
    })();
  }

  AOS.init({
    duration: 1000,
    once: true,
    startEvent: "manual",
    disable: "mobile",
    disableMutationObserver: true,
  });

  onElementHeightChange(document.body, function () {
    AOS.refresh();
    checkAOS();
  });

  function checkAOS() {
    const scrollTop = $(window).scrollTop();
    const windowHeight = $(window).height();
    const offsetTrigger = 150;

    $('[data-aos]:not(.aos-animate)').each(function () {
      const $elem = $(this);
      const elemTop = $elem.offset().top;
      if (scrollTop + windowHeight > elemTop + offsetTrigger) {
        $elem.addClass("aos-animate");
      }
    });
  }

  checkAOS();
  $(window).on("scroll", function () {
    checkAOS();
  });
};
NN_FRAMEWORK.Splide = function () {
  // const { Grid } = window.splide.Extensions;

  if (isExist($(".splide.slideintro:not(.is-initialized)"))) {
    new Splide(".splide.slideintro", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 1, perMove: 1, gap: 10,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 1, gap: 15, },
        600: { perPage: 1, gap: 15, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidedaotao:not(.is-initialized)"))) {
    new Splide(".splide.slidedaotao", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 1, perMove: 1, gap: 10,
      pagination: false, arrows: true,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 1, gap: 15, },
        600: { perPage: 1, gap: 15, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidebanggia:not(.is-initialized)"))) {
    new Splide(".splide.slidebanggia", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 2, perMove: 1, gap: 40,
      pagination: false, arrows: true,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 15, },
        600: { perPage: 1, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidedichvu:not(.is-initialized)"))) {
    new Splide(".splide.slidedichvu", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 3, perMove: 1, gap: 18,
      pagination: false, arrows: true,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 10, },
        600: { perPage: 2, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidecombo:not(.is-initialized)"))) {
    new Splide(".splide.slidecombo", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 3, perMove: 1, gap: 25,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 10, },
        600: { perPage: 1, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidefeedback:not(.is-initialized)"))) {
    new Splide(".splide.slidefeedback", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", autoplay: true, interval: 3000, speed: 1000,
      perPage: 3, perMove: 1, gap: 35,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 15, },
        600: { perPage: 1, gap: 15, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidealbum:not(.is-initialized)"))) {
    new Splide(".splide.slidealbum", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", autoplay: true, interval: 3000, speed: 1000,
      perPage: 3, perMove: 1, gap: 15,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 15, },
        600: { perPage: 2, gap: 15, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidevideo:not(.is-initialized)"))) {
    new Splide(".splide.slidevideo", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 1, perMove: 1, gap: 10,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 1, gap: 10, },
        600: { perPage: 1, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidetc:not(.is-initialized)"))) {
    new Splide(".splide.slidetc", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 4, perMove: 1, gap: 25,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 15, },
        600: { perPage: 1, gap: 15, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidespnb:not(.is-initialized)"))) {
    new Splide(".splide.slidespnb", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 3, perMove: 1, gap: 25,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 1, gap: 15, },
        600: { perPage: 1, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.listsp:not(.is-initialized)"))) {
    $(".splide.listsp").each(function () {
      new Splide(this, {
        lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
        type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
        perPage: 4, perMove: 1, gap: 25,
        pagination: false, arrows: false,
        waitForTransition: false, updateOnMove: true,
        breakpoints: {
          870: { perPage: 2, gap: 15, },
          600: { perPage: 1, gap: 10, },
        }
      }).mount();
    });
  }

  if (isExist($(".splide.slideqc:not(.is-initialized)"))) {
    new Splide(".splide.slideqc", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 1, perMove: 1, gap: 10,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 1, gap: 10, },
        600: { perPage: 1, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidedt:not(.is-initialized)"))) {
    new Splide(".splide.slidedt", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
      perPage: 6, perMove: 1, gap: 8,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 15, },
        600: { perPage: 2, gap: 15, },
      }
    }).mount();
  }

  if (isExist($(".splide.slidetintuc:not(.is-initialized)"))) {
    new Splide(".splide.slidetintuc", {
      lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: true, interval: 5000, speed: 1000,
      perPage: 3, perMove: 1, gap: 18,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
        870: { perPage: 2, gap: 15, },
        600: { perPage: 1, gap: 10, },
      }
    }).mount();
  }

  if (isExist($(".splide.ajaxProduct:not(.is-initialized)"))) {
    $(".splide.ajaxProduct:not(.is-initialized)").each(function () {
      new Splide(this, {
        lazyLoad: "nearby", pauseOnHover: true, pauseOnFocus: false,
        type: "slide", rewind: true, autoplay: true, interval: 3000, speed: 1000,
        perPage: 5, perMove: 1, gap: 15,
        pagination: false, arrows: false,
        waitForTransition: false, updateOnMove: true,
        breakpoints: {
          870: { perPage: 3, gap: 15, },
          600: { perPage: 2, gap: 10, },
        }
      }).mount();
    });
  }

  if (isExist($(".splide.procategory:not(.is-initialized)"))) {
    $(".splide.procategory:not(.is-initialized)").each(function () {
      new Splide(this, {
        lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
        type: "slide", rewind: false,
        autoplay: false, interval: 2500, gap: 20,
        drag: "free", autoWidth: true,
        pagination: false, arrows: false,
        waitForTransition: false, updateOnMove: true,
      }).mount();
    });
  }

  // if (isExist($(".splide.pronb:not(.is-initialized)"))) {
  //   let pronb = new Splide(".splide.pronb", {
  //     lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
  //     type: "slide", rewind: true, autoplay: false, interval: 2500, speed: 1000,
  //     perPage: 4, perMove: 1, gap: 20,
  //     pagination: false, arrows: false,
  //     waitForTransition: false, updateOnMove: true,
  //     breakpoints: {
  //       870: { perPage: 3, gap: 15, },
  //       600: { perPage: 2, gap: 15, },
  //     }
  //   });

  //   $(document).on('click', '.pronb-nav--left', function () {
  //     pronb.go("<");
  //   });

  //   $(document).on('click', '.pronb-nav--right', function () {
  //     pronb.go(">");
  //   });

  //   pronb.mount();
  // }

  if (isExist($(".splide.slideshow:not(.is-initialized)"))) {
    new Splide(".splide.slideshow", {
      lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: false, interval: 2500, speed: 1000,
      perPage: 1, perMove: 1, gap: 10,
      pagination: true, arrows: false,
      waitForTransition: false, updateOnMove: true,
    }).mount();
  }

  if (isExist($(".splide.slideshow2:not(.is-initialized)"))) {
    new Splide(".splide.slideshow2", {
      direction: "ttb", height: "414px", lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
      type: "slide", rewind: true, autoplay: false, interval: 2500, speed: 1000,
      perPage: 2, perMove: 1, gap: 10,
      pagination: false, arrows: false,
      waitForTransition: false, updateOnMove: true,
      breakpoints: {
          870: { perPage: 2, gap: 15, height: "unset", },
          600: { perPage: 1, gap: 10, },
        }
    }).mount();
  }

  // if (isExist($(".splide.vertical:not(.is-initialized)"))) {
  //     var splide = new Splide(".splide.vertical", {
  //         lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
  //         type: "slide", rewind: true, autoplay: false,
  //         interval: 2500, speed: 1000, pagination: false, arrows: false,
  //         perPage: 2, perMove: 1, gap: 10,
  //         direction: "ttb", height: "auto",
  //         drag: false, //free
  //         waitForTransition: false, updateOnMove: true,
  //     });
  //     splide.on("ready", function () {
  //         let totalGap = splide.options.gap * (splide.options.perPage - 1);
  //         let firstSlide = splide.Components.Slides.getAt(0).slide;
  //         let containerHeight =
  //             splide.options.perPage * firstSlide.clientHeight + 1 + totalGap;
  //         splide.options = {
  //             height: containerHeight + "px",
  //         };
  //     });
  //     splide.mount();
  // }

  if (isExist($(".splide.prodetail__thumb:not(.is-initialized)"))) {
    let prodetail__thumb = new Splide(".splide.prodetail__thumb", {
      lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
      type: "slide", rewind: true, pagination: false, arrows: false, gap: 15,
      waitForTransition: false, updateOnMove: true,
    });

    if (isExist($(".splide.prodetail__nav:not(.is-initialized)"))) {
      let prodetail__nav = new Splide(".splide.prodetail__nav", {
        lazyLoad: "nearby", pauseOnHover: false, pauseOnFocus: false,
        type: "slide", perPage: 4, perMove: 1, gap: 10,
        pagination: false, arrows: false, isNavigation: true,
        waitForTransition: false, updateOnMove: true,
      });

      prodetail__thumb.on('move', function (newIndex) {
        let newVerticalIndex = newIndex % prodetail__nav.length;
        prodetail__nav.go(newVerticalIndex);
      });

      prodetail__nav.on('move', function (newIndex) {
        let newVerticalIndex = newIndex % prodetail__thumb.length;
        prodetail__thumb.go(newVerticalIndex);
      });

      const navSlides = document.querySelectorAll(".splide.prodetail__nav .splide__slide");
      navSlides.forEach((slide, index) => {
        slide.addEventListener("click", () => {
          prodetail__thumb.go(index);
        });
      });

      prodetail__nav.mount();
    }
    prodetail__thumb.mount();
  }
};
NN_FRAMEWORK.Recaptcha = function () {
  grecaptcha.ready(function () {
    if ($("#form_contact").length > 0) {
      $("body").on("submit", "#form_contact", function (event) {
        event.preventDefault();
        grecaptcha.ready(async function () {
          await generateCaptcha(
            "contact",
            "recaptchaResponseContact",
            "form_contact",
          );
        });
      });
    }

    if ($("#form_newsletter").length > 0) {
      $("body").on("submit", "#form_newsletter", function (event) {
        event.preventDefault();
        grecaptcha.ready(async function () {
          await generateCaptcha(
            "newsletter",
            "recaptchaResponseNewsletter",
            "form_newsletter",
          );
        });
      });
    }
  });
};

NN_FRAMEWORK.Translates = function(){

    $("h1.title.gray").remove();

    
    $(".dropdown-lang").click(function(){
        var lang = $(this).attr("data-lang");
        var name = $(this).attr("data-name");
        var icon = $(this).attr("data-icon");

        $("#dropdown-translate span").html(name);
        $(".translate-res #dropdown-translate img").attr('src', 'assets/images/' + icon);
        $(".translate-res #dropdown-translate img").attr('alt', name);
        doGoogleLanguageTranslator(lang);
    });

    if(readCookie('googtrans') && ARRAY_LANGS)
    {       
        var lang = readCookie('googtrans');
        lang = lang.replace('/vi/', '');

        for(i in ARRAY_LANGS)
        {
            if(ARRAY_LANGS[i].lang == lang)
            {
                $(".header-translate #dropdown-translate span").html(ARRAY_LANGS[i].name);
                $(".translate-res #dropdown-translate img").attr('src', 'assets/images/' + ARRAY_LANGS[i].icon);
                $(".translate-res #dropdown-translate img").attr('alt', ARRAY_LANGS[i].name);
            }
        }
    }
};

/* Ready */
$(document).ready(function () {
  NN_FRAMEWORK.Api();
  NN_FRAMEWORK.FormStuff();
  NN_FRAMEWORK.Popup();
  NN_FRAMEWORK.Swiper();
  NN_FRAMEWORK.Splide();
  NN_FRAMEWORK.GoTop();
  NN_FRAMEWORK.Menu();
  NN_FRAMEWORK.Search();
  NN_FRAMEWORK.loadNameInputFile();
  NN_FRAMEWORK.Main();
  NN_FRAMEWORK.AOS();
  NN_FRAMEWORK.Translates();
  if (RECAPTCHA_ACTIVE) {
    NN_FRAMEWORK.Recaptcha();
  }
  if (isExist($(".comment-page"))) {
    new Comments(".comment-page", BASE);
  }
  new Cart(BASE);
});

window.addEventListener("load", () => {
  NN_FRAMEWORK.Img();
});