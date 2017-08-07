var myApp = new Framework7();
var ready = 0;
var db;
var loadingTextLabel = $("#loadingText");

var authenticate = {
    neptun: null,
    szektor: null,
    utca: null
};

var mainView = myApp.addView('.view-main', {
    dynamicNavbar: true
});

$(document).ready(function(){
    loadingTextLabel.html("jQuery betöltve");
    myApp = new Framework7();
    loadingTextLabel.html("Framework elkészítve");
    ready++;
    if(ready == 2){
        loaded();
    }
    document.addEventListener("backbutton", onBackKeyDown, false);
    $("#mainmenu_navbar").append("<div class=\"right\"><a href=\"javascript:loaded()\" class=\"back link\"><span>Előre</span> </a> <i class=\"icon icon-forward\"></i></div>");
});
window.onload = function(){
    document.addEventListener("deviceready", onDeviceReady, false);
}
function onBackKeyDown() {
    back();
}
function back(close){
    close = close || false;
    if(close) {
        if (navigator.app) {
            navigator.app.exitApp();
        } else if (navigator.device) {
            navigator.device.exitApp();
        } else {
            window.close();
        }
    }
    mainView.router.back();
}

function onDeviceReady() {
    loadingTextLabel.html("Használatra kész");
    ready++;
    if(ready == 2){
        loaded();
    }
}

function loadPage(page){
    mainView.router.loadPage(page+'.html');
    if (eval("typeof " + page) === 'function') {
        eval(page+"()");
    }
}

function loaded(){
    loadingTextLabel.html("Adatbázis betöltése");
    db = window.openDatabase("varosifak", "1.0", "Varosi Fak", 2*1024*1024);
    loadingTextLabel.html("Felhasználó adatainak betöltése");

    authenticate.neptun = window.localStorage.getItem("neptun");
    authenticate.szektor = window.localStorage.getItem("szektor");
    authenticate.utca = window.localStorage.getItem("utca");
    if(authenticate.neptun != null && authenticate.szektor != null && authenticate.utca != null){
        console.log("Van adat");
    }else{
        loadPage("login");
    }
    $("#logo_close").on("click", function(){
        back(true);
    });
    $("#logo_close").html("<img src=\"img/logo_close.png\"/>");
    loadingTextLabel.html("Az alkalmazás bezárásához kattints a piros X-re");
}

// Export selectors engine
var $$ = Dom7;

// Generate dynamic page
var dynamicPageIndex = 0;
function createContentPage() {
	mainView.router.loadContent(
        '<!-- Top Navbar-->' +
        '<div class="navbar">' +
        '  <div class="navbar-inner">' +
        '    <div class="left"><a href="#" class="back link"><i class="icon icon-back"></i><span>Back</span></a></div>' +
        '    <div class="center sliding">Dynamic Page ' + (++dynamicPageIndex) + '</div>' +
        '  </div>' +
        '</div>' +
        '<div class="pages">' +
        '  <!-- Page, data-page contains page name-->' +
        '  <div data-page="dynamic-pages" class="page">' +
        '    <!-- Scrollable page content-->' +
        '    <div class="page-content">' +
        '      <div class="content-block">' +
        '        <div class="content-block-inner">' +
        '          <p>Here is a dynamic page created on ' + new Date() + ' !</p>' +
        '          <p>Go <a href="#" class="back">back</a> or go to <a href="services.html">Services</a>.</p>' +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>'
    );
	return;
}