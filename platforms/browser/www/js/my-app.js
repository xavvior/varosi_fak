var myApp = new Framework7();
var ready = 0;
var db;
var loadingTextLabel = $("#loadingText");

var authenticate = {
    auth_token: null,
    neptun: null,
    szektor: null,
    utca: null,
    felev: null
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


myApp.onPageBeforeInit('login', function(page){
    $.getJSON( "https://irinyi.cloud/varosi_fak/api/?action=SzektorUtca", function( data ) {
        var items = [];
        items.push("<option selected disabled>Kérlek válassz</option>");
        $.each( data, function( key, val ) {
            items.push( "<option value='"+val.szektor_kod+"/"+val.utca_kod+"'>"+val.utca_nev+"</option>" );
        });
        $( "#szektorutca" ).html(items.join(""));
    });

    $.getJSON( "https://irinyi.cloud/varosi_fak/api/?action=Idoszakok", function( data ) {
        var items = [];
        items.push("<option selected disabled>Kérlek válassz</option>");
        $.each( data, function( key, val ) {
            items.push("<option value='" + val.felev + "'>" + val.felev + "</option>");
        });
        $( "#felev" ).html(items.join(""));
    });
});
myApp.onPageInit('login', function (page) {
    $("#loginForm").submit(function(event) {
        $('#loginButton').attr('disabled','disabled');
        event.preventDefault();
        var data = $("#loginForm").serialize();
        var $form = $( this ),
            url = $form.attr( 'action' );
        var posting = $.post( url, data );

        posting.done(function( data ) {
            if(data.code==0){
                $('#loginButton').removeAttr('disabled');
                myApp.alert(data.modal.text, data.modal.title);
            }else{
                window.localStorage.setItem("auth_token", data.auth_token);
                window.localStorage.setItem("neptun", data.neptun);
                window.localStorage.setItem("szektor", data.szektor);
                window.localStorage.setItem("utca", data.utca);
                window.localStorage.setItem("felev", data.felev);
                loadAuthentication();
                if(data.code==1) {
                    console.log("Siker");
                }else if(data.code==2){
                    myApp.alert(data.modal.text, data.modal.title);
                    mainView.router.loadPage('adategyeztetes.html');
                }
            }
        });
    });
});

myApp.onPageBeforeAnimation('loadingScreen', function(page){
    console.log("Run");
});

myApp.onPageBeforeInit('adategyeztetes', function(page){
    $("input[name='neptunkod']").val(authenticate.neptun);
});
myApp.onPageInit('adategyeztetes', function (page) {
    $("#adategyeztetoForm").submit(function(event) {
        $('#adategyeztetoButton').attr('disabled','disabled');
        event.preventDefault();
        var data = $("#adategyeztetoForm").serialize();
        var $form = $( this ),
            url = $form.attr( 'action' );
        var posting = $.post( url, data );

        posting.done(function( data ) {
            if(data.code==0){
                $('#loginButton').removeAttr('disabled');
                myApp.alert(data.modal.text, data.modal.title);
            }else{
                window.localStorage.setItem("auth_token", data.auth_token);
                window.localStorage.setItem("neptun", data.neptun);
                window.localStorage.setItem("szektor", data.szektor);
                window.localStorage.setItem("utca", data.utca);
                window.localStorage.setItem("felev", data.felev);
                loadAuthentication();
                if(data.code==1) {
                    console.log("Siker");
                }else if(data.code==2){
                    myApp.alert(data.modal.text, data.modal.title);
                    mainView.router.loadPage('adategyeztetes.html');
                }
            }
        });
    });
});



function logout(){
    window.localStorage.removeItem("auth_token");
    window.localStorage.removeItem("neptun");
    window.localStorage.removeItem("szektor");
    window.localStorage.removeItem("utca");
    window.localStorage.removeItem("felev");
    loadAuthentication();
}

function loadAuthentication(){
    authenticate.auth_token = window.localStorage.getItem("auth_token");
    authenticate.neptun = window.localStorage.getItem("neptun");
    authenticate.szektor = window.localStorage.getItem("szektor");
    authenticate.utca = window.localStorage.getItem("utca");
    authenticate.felev = window.localStorage.getItem("felev");
}

function loaded(){
    loadingTextLabel.html("Adatbázis betöltése");
    db = window.openDatabase("varosifak", "1.0", "Varosi Fak", 2*1024*1024);
    loadingTextLabel.html("Felhasználó adatainak betöltése");

    loadAuthentication();
    if(authenticate.auth_token != null && authenticate.neptun != null && authenticate.szektor != null && authenticate.utca != null && authenticate.felev != null){
        var checking = $.post( "https://irinyi.cloud/varosi_fak/api/?action=CheckIn",
            {
                auth_token: authenticate.auth_token,
                neptun: authenticate.neptun,
                szektorutca: authenticate.szektor+"/"+authenticate.utca,
                felev: authenticate.felev
            }
            );
        console.log("Post");
        checking.done(function( data ) {
            console.log(data);
            if(data.code==0){
                console.log("Logout");
                logout();
                mainView.router.loadPage('login.html');
            }else{
                if(data.code==1) {
                    console.log("Siker");
                }else if(data.code==2){
                    console.log("Adategyeztetes");
                    myApp.alert(data.modal.text, data.modal.title);
                    mainView.router.loadPage('adategyeztetes.html');
                }
            }
        });
    }else{
        mainView.router.loadPage('login.html');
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