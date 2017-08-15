var fak = new Array();
var currentSelected = null;
var watchID;
var currentPosition = {
    lat: null,
    lng: null,
    acc: 9999999999999999
};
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

var map, marker, circle1, circle2;
var pontos = false;
function onSuccess(position)
{
    if( Math.round(position.coords.accuracy*100)/100 <= Math.round(currentPosition.acc*100)/100 ) {
        if(Math.round(position.coords.accuracy*100)/100 <= 6){
            pontos = true;
            $("#GPSPontositStop").attr('class', 'button button-big button-fill color-green');
            $("#GPSPontositStop").html("Pontos pozíció - Tovább");
        }
        currentPosition.lat= position.coords.latitude;
        currentPosition.lng = position.coords.longitude;
        currentPosition.acc = position.coords.accuracy;

        $("input[name='koordinatak']").val(currentPosition.lat+", "+currentPosition.lng);
        $("input[name='pontossag']").val((Math.round(currentPosition.acc*100)/100)+" méter (Ajánlott: min. 6 méter)");

        var pos = {lat: currentPosition.lat, lng: currentPosition.lng};

        map.panTo(pos);
        marker.setPosition(pos);
        circle.setMap(null);
        circle = new google.maps.Circle({
            center: pos,
            radius: currentPosition.acc,
            map: map,
            fillColor: '#FF0000',
            fillOpacity: 0.2,
            strokeColor: '#FF0000',
            strokeOpacity: 0.7
        });
        map.fitBounds(circle.getBounds());
    }
}

function onError(error)
{
    myApp.alert('code: ' + error.code + '\n' + error.message + '\n', "");
}

function gpsSpecify(){
    watchID = navigator.geolocation.watchPosition(onSuccess, onError,
        {
            timeout: 3000,
            enableHighAccuracy: true
        });
}

function step2(){
    $("#map-canvas").height( $("body").height()/100*45 );
    navigator.geolocation.getCurrentPosition(onSuccess, onerror, { enableHighAccuracy: true });
    map = new google.maps.Map(document.getElementById('map-canvas'), {
        zoom: 10,
        center: {lat: 46.2500813, lng: 20.1449711}
    });
    marker = new google.maps.Marker({
        position: {lat: 46.2500813, lng: 20.1449711},
        map: map
    });
    circle = new google.maps.Circle({
        center: {lat: 46.2500813, lng: 20.1449711},
        radius: 30000,
        map: map,
        fillColor: '#FF0000',
        fillOpacity: 0.2,
        strokeColor: '#FF0000',
        strokeOpacity: 0.7
    });
    map.fitBounds(circle.getBounds());

    $("#GPSPontositStart").on("click", function(){
        myApp.alert("Kérlek állj pontosan a bemérendő fa alá!", "Figyelem!", function(){
            $("#GPSPontositStart").hide(function(){
                $("#GPSPontositStop").show();
                $("#GPSPontositStop").on("click", function(){
                    if(pontos){
                        navigator.geolocation.clearWatch(watchID);
                        $("#step_2").hide(function(){
                            $("#step_3").show(function(){
                                step3();
                            });
                        });
                    }else{
                        myApp.confirm("A pozíció bemérésének pontossága még az ajánlott értéken kívül esik. Biztos, hogy elmented a jelenlegi pontossággal a fát?\nKésőbb is emlékezned kell rá, hogy hol van pontosan!", "Még nem teljesen pontos...", function(){
                            navigator.geolocation.clearWatch(watchID);
                            $("#step_2").hide(function(){
                                $("#step_3").show(function(){
                                    step3();
                                });
                            });
                        }, function(){});
                    }
                });
            });
            gpsSpecify();
        });
    });
}

var kepek = {
    kep1: null,
    kep2: null
};
function step3_kepek(){
    if(kepek.kep1){
        $("#picture1").html("<IMG id='myImage1' height='100%' width='100%'>");
        var image1 = document.getElementById('myImage1');
        image1.src = kepek.kep1;
    }else{
        $("#picture1").html('<span class="glyphicon glyphicon-camera camicon"></span>');
    }
    if(kepek.kep2){
        $("#picture2").html("<IMG id='myImage2' height='100%' width='100%'>");
        var image2 = document.getElementById('myImage2');
        image2.src = kepek.kep2;
    }else{
        $("#picture2").html('<span class="glyphicon glyphicon-camera camicon"></span>');
    }
}
function step3(){
    var cameraOptions = {
        quality: 50,
        allowEdit: false,
        targetWidth: 1080,
        targetHeight: 1920,
        cameraDirection: 0,
        mediaType: 0,
        correctOrientation: true,
        destinationType: Camera.DestinationType.FILE_URI
    };
    $("#picture1").on("click", function(){
        if(kepek.kep1) {
            myApp.confirm("Itt már van egy elkészült kép. Biztos szeretnéd törölni?","Törlöd?", function(){
                kepek.kep1 = null;
                step3_kepek();
            }, function(){});
        }else{
            navigator.camera.getPicture(function (imageURI) {
                kepek.kep1 = imageURI;
                step3_kepek();
            }, function () {
            }, cameraOptions);
        }
    });

    $("#picture2").on("click", function(){
        if(kepek.kep2) {
            myApp.confirm("Itt már van egy elkészült kép. Biztos szeretnéd törölni?","Törlöd?", function(){
                kepek.kep2 = null;
                step3_kepek();
            }, function(){});
        }else{
            navigator.camera.getPicture(function (imageURI) {
                kepek.kep2 = imageURI;
                step3_kepek();
            }, function () {
            }, cameraOptions);
        }
    });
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