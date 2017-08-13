var fak = new Array();
var currentSelected = null;

var fa = {
    'auth_token': authenticate.auth_token,
    'neptun': authenticate.neptun,
    'szektor': authenticate.szektor,
    'utca': authenticate.utca,
    'felev': authenticate.felev,
    'utcanev': null,
    'fa_fajta': null
};

myApp.onPageBeforeAnimation('farogzites', function(page){
    var post = {
        'auth_token': authenticate.auth_token,
        'neptun': authenticate.neptun,
        'szektor': authenticate.szektor,
        'utca': authenticate.utca,
        'felev': authenticate.felev
    };
    $.post( "https://irinyi.cloud/varosi_fak/api/?action=Rogzites&step=0", post ).done(function( data ) {
        if(data.status == 0){
            logout();
            mainView.router.loadPage('login.html');
            myApp.closePanel();
        }
        fa.utcanev = data.utcanev;
        $("input[name='utcanev']").val(fa.utcanev);
    });

});

var GPSonSuccess = function(position) {
    console.log('Latitude: '          + position.coords.latitude          + '\n' +
        'Longitude: '         + position.coords.longitude         + '\n' +
        'Altitude: '          + position.coords.altitude          + '\n' +
        'Accuracy: '          + position.coords.accuracy          + '\n' +
        'Altitude Accuracy: ' + position.coords.altitudeAccuracy  + '\n' +
        'Heading: '           + position.coords.heading           + '\n' +
        'Speed: '             + position.coords.speed             + '\n' +
        'Timestamp: '         + position.timestamp                + '\n');
};

function GPSonError(error) {
    console.log('code: '    + error.code    + '\n' +
        'message: ' + error.message + '\n');
}


function step2(){
    $("#terkep").html("<iframe style='margin-bottom: 5px;margin-top:0px;margin-left:1%;margin-right:1%;width:98%;' height='50%'frameborder='0' style='border:0' src='https://www.google.com/maps/embed/v1/place?key=AIzaSyBt6MUOMu8M49IY1I9VSdu1rLNGniXbT3M&q=Dévaványa Sirály 16'></iframe>");
    navigator.geolocation.getCurrentPosition(GPSonSuccess, GPSonError);
}

myApp.onPageBeforeInit('farogzites', function(page){
    $.getJSON( "https://irinyi.cloud/varosi_fak/api/?action=Faklista", function( data ) {
        var items = [];
        items.push("<option selected disabled>Kérlek válassz</option>");
        items.push("<option value='0'>Nem tudom eldönteni</option>");
        fak[0] = {
            megjegyzes: "A faj meghatározásához segítséget kérsz. Minden más adatot tölts ki, illetve küldj be a fáról képeket is!\nA segítők a kitöltött fa-adatlap alapján meghatározzák majd a fa pontos faját és véglegesíteni fogják a felvitelt!\nNagyon fontos, hogy csak azzal foglalkoznak a segítők, amiknél már csak a faj meghatározása hiányzik!",
            kepek: null
        };
        $.each( data, function( key, val ) {
            items.push("<optgroup label='"+val.kategoria+"'>");
            $.each( val.fajok, function (key_faj, val_faj){
                fak[val_faj.id] = val_faj;
                items.push("<option value='"+val_faj.id+"'>"+val_faj.magyar+" / "+val_faj.latin+"</option>");
            });
            items.push("</optgroup>");
        });
        $( "#neve" ).html(items.join(""));
    });

    $$('#kepekAFarol').on('click', function () {
        myApp.photoBrowser({
            photos : fak[currentSelected].kepek,
            theme: 'dark',
            captionsTheme: 'dark',
            material: true,
            type: 'popup',
            backLinkText: 'Bezár',
            ofText: '/'
        }).open();
    });

    $( "#neve" ).change(function() {
        $("#nextButton").show();
        var value = $( "#neve" ).val();
        currentSelected = value;
        fa.fa_fajta = currentSelected;
        if(fak[value].kepek && fak[value].kepek.length>0) {
            $("#kepekAFarol").html("Képek erről: " + fak[value].magyar);
            $("#faKepek").show();
        }else{
            $("#faKepek").hide();
        }

        $("#faLeiras").html(fak[value].megjegyzes != null && fak[value].megjegyzes.length>0 ? fak[value].megjegyzes : "Nincsenek");
        $("#treeInformation").show();

        $("#nextSlideButton_1").on("click", function(){
            $("#step_1").hide(function(){
                $("#step_2").show(function(){
                    step2();
                });
            });
        });

    });
});