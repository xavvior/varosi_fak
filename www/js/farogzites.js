var fak = new Array();
var watchID;
var currentStep = 1;
var fa = {
    auth_token: null,
    neptun: null,
    szektor: null,
    utca: null,
    felev: null,
    utcanev: null,
    tipus: null,
    fa_fajta: null,
    lat: null,
    lng: null,
    acc: 9999999999,
    timestamp: null,
    image1: null,
    image2: null,
    koronaAllapota: null,
    koronaForma: null,
    koronaFormaEgyeb: null,
    koronaAtmero: null,
    koronaban: null,
    koronaAlapnal: null,
    koronaHiany: null,
    koronaElhalt: null,
    koronaFeny: null,
    torzsAllapota: null,
};
var map;
var marker;
var circle;
var pontos = false;
var farogzitVerem = [];

function onSuccess(position) {
    if (Math.round(position.coords.accuracy * 100) / 100 <= 6 && Math.round(position.coords.accuracy * 100) / 100 < Math.round(fa.acc * 100) / 100) {
        fa.timestamp = position.timestamp;
    } else {
        if (fa.timestamp && (fa.timestamp + 10000 < position.timestamp)) {
            navigator.geolocation.clearWatch(watchID);
            $("#step_2").hide(function () {
                $("#step_3").show(function () {
                    step3();
                });
            });
        }
    }

    if (Math.round(position.coords.accuracy * 100) / 100 <= Math.round(fa.acc * 100) / 100) {
        if (Math.round(position.coords.accuracy * 100) / 100 <= 6) {
            pontos = true;
            $("#GPSPontositStop").attr('class', 'button button-big button-fill color-green');
            $("#GPSPontositStop").html("Már majdnem kész...Várj!");
            $("#GPSPontositStop").prop('disabled', true);
        }
        fa.lat = position.coords.latitude;
        fa.lng = position.coords.longitude;
        fa.acc = position.coords.accuracy;

        $("input[name='koordinatak']").val(fa.lat + ", " + fa.lng);
        $("input[name='pontossag']").val((Math.round(fa.acc * 100) / 100) + " méter (Ajánlott: min. 6 méter)");

        var pos = {lat: fa.lat, lng: fa.lng};

        map.panTo(pos);
        //map.setCenter(pos);
        map.setZoom(fa.acc > 1000 ? 10 : (fa.acc > 500 ? 12 : fa.acc > 100 ? 13 : fa.acc > 20 ? 15 : 17));

        marker.setPosition(pos);
        circle.setMap(null);
        circle = new google.maps.Circle({
            center: pos,
            radius: fa.acc,
            map: map,
            fillColor: '#FF0000',
            fillOpacity: 0.2,
            strokeColor: '#FF0000',
            strokeOpacity: 0.7
        });

    }
}

function onError(error) {
    console.log('code: ' + error.code + '\n' + error.message + '\n', "");
}

function gpsSpecify() {
    watchID = navigator.geolocation.watchPosition(onSuccess, onError,
        {
            timeout: 3000,
            enableHighAccuracy: true
        });
}

function step1() {
    farogzitVerem.push(1);

    /*$("#step_1").hide(function () {
        $("#step_6").show();
        step6();
    });
    */
    
    $('input[type=radio][name=tipus]').change(function () {
        fa.tipus = $('input[name=tipus]:checked').val();
        if (fa.tipus == 1) {
            $("#faNev").show();
            if (fa.fa_fajta) {
                $("#treeInformation").show();
                $("#nextButton").show();
            } else {
                $("#treeInformation").hide();
                $("#nextButton").hide();
            }
        } else {
            $("#faNev").hide();
            $("#treeInformation").hide();
            $("#nextButton").show();
        }
    });

    $('#kepekAFarol').off().on('click', function () {
        myApp.photoBrowser({
            photos: fak[fa.fa_fajta].kepek,
            theme: 'dark',
            captionsTheme: 'dark',
            material: true,
            type: 'popup',
            backLinkText: 'Bezár',
            ofText: '/'
        }).open();
    });

    $("#neve").change(function () {
        $("#nextButton").show();
        var value = $("#neve").val();
        fa.fa_fajta = value;
        if (fak[value].kepek && fak[value].kepek.length > 0) {
            $("#kepekAFarol").html("Képek erről: " + fak[value].magyar);
            $("#faKepek").show();
        } else {
            $("#faKepek").hide();
        }

        $("#faLeiras").html(fak[value].megjegyzes != null && fak[value].megjegyzes.length > 0 ? fak[value].megjegyzes : "Nincsenek");
        $("#treeInformation").show();
    });
    $("#nextSlideButton_1").off('click').on("click", function () {
        if (fa.fa_fajta || fa.tipus != 1) {
            $("#step_1").hide(function () {
                $("#step_2").show(function () {
                    step2();
                });
            });
        }
    });
}

function step2() {
    farogzitVerem.push(2);
    $("input[name='hazszam']").focus();
    $("input[name='hazszam']").on("change", function () {
        var hazszamLength = $("input[name='hazszam']").val().length;
        if (hazszamLength == 0) {
            $("#positionalas").hide();
        } else {
            $("#positionalas").show();
        }
    });

    if (!fa.lat) {
        map = new google.maps.Map(document.getElementById('map-canvas'), {
            zoom: 8,
            center: {lat: 46.2500813, lng: 20.1449711}
        });
        marker = new google.maps.Marker({
            position: {lat: 46.2500813, lng: 20.1449711},
            map: map
        });
        circle = new google.maps.Circle({
            center: {lat: 46.2500813, lng: 20.1449711},
            radius: 5000,
            map: map,
            fillColor: '#FF0000',
            fillOpacity: 0.2,
            strokeColor: '#FF0000',
            strokeOpacity: 0.7
        });
        map.fitBounds(circle.getBounds());
    }

    $("#GPSPontositStart").off('click').on("click", function () {
        $("#GPSPontositNext").hide();
        myApp.alert("Állj a bemérendő fá torzséhez, majd nyomd meg az Ok gombot!", "Figyelem!", function () {
            $("#GPSPontositStart").hide(function () {
                $("#GPSPontositStop").show();
                $("#GPSPontositStop").off('click').on("click", function () {
                    if (!pontos) {
                        myApp.confirm("A pozíció bemérésének pontossága még az ajánlott értéken kívül esik. Biztos, hogy elmented a jelenlegi pontossággal a fát?\nKésőbb is emlékezned kell rá, hogy hol van pontosan!", "Még nem teljesen pontos...", function () {
                            navigator.geolocation.clearWatch(watchID);
                            $("#step_2").hide(function () {
                                $("#step_3").show(function () {
                                    step3();
                                });
                            });
                        }, function () {
                        });
                    }
                });
            });
            gpsSpecify();
        });
    });
}

function step3_kepek() {
    if (fa.image1) {
        $("#picture1").html("<IMG id='myImage1' height='100%' width='100%'>");
        var image1 = document.getElementById('myImage1');
        image1.src = fa.image1;
    } else {
        $("#picture1").html('<span class="glyphicon glyphicon-camera camicon"></span>');
    }
    if (fa.image2) {
        $("#picture2").html("<IMG id='myImage2' height='100%' width='100%'>");
        var image2 = document.getElementById('myImage2');
        image2.src = fa.image2;
    } else {
        $("#picture2").html('<span class="glyphicon glyphicon-camera camicon"></span>');
    }
    if (image1 || device.platform.toLowerCase() != "android") {
        $("#nextSlideButton_3").show();
    } else {
        $("#nextSlideButton_3").hide();
    }
}
function step3() {
    farogzitVerem.push(3);
    step3_kepek();


    $("#GPSPontositStop").attr('class', 'button button-big button-fill color-red');
    $("#GPSPontositStop").html("Pozícionálás megszakítása");
    $("#GPSPontositStop").prop('disabled', false);
    $("#GPSPontositStop").hide();
    $("#GPSPontositStart").show();
    $("#GPSPontositStart").html("Újrapozícionálás");
    $("#GPSPontositNext").show();
    $("#GPSPontositNext").off('click').on("click", function () {
        $("#step_2").hide(function () {
            $("#step_3").show();
            step3();
        });
    });

    $("#nextSlideButton_3").off('click').on("click", function () {
        $("#step_3").hide(function () {
            $("#step_4").show();
            step4();
        });
    });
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
    $("#picture1").off('click').on("click", function () {
        if (fa.image1) {
            myApp.confirm("Itt már van egy elkészült kép. Biztos szeretnéd törölni?", "Törlöd?", function () {
                fa.image1 = null;
                step3_kepek();
            }, function () {
            });
        } else {
            navigator.camera.getPicture(function (imageURI) {
                fa.image1 = imageURI;
                step3_kepek();
            }, function () {
            }, cameraOptions);
        }
    });

    $("#picture2").off('click').on("click", function () {
        if (fa.image2) {
            myApp.confirm("Itt már van egy elkészült kép. Biztos szeretnéd törölni?", "Törlöd?", function () {
                fa.image2 = null;
                step3_kepek();
            }, function () {
            });
        } else {
            navigator.camera.getPicture(function (imageURI) {
                fa.image2 = imageURI;
                step3_kepek();
            }, function () {
            }, cameraOptions);
        }
    });
}

/**
 * Korona állapotának besorolása
 */
function step4() {
    farogzitVerem.push(4);
    $('input[type=radio][name=korona_allapota]').off().on("change", function () {
        fa.koronaAllapota = $('input[name=korona_allapota]:checked').val();
        $("#step_4").hide(function () {
            $("#step_5").show();
            step5();
        });
    });
}

/**
 * Korona forma meghatározása
 */
function step5() {
    farogzitVerem.push(5);
    $('input[type=radio][name=koronaforma]').off().on("change", function () {
        fa.koronaForma = $('input[name=koronaforma]:checked').val();
        if (fa.koronaForma == 11) {
            $("#koronaFormaEgyebDIV").show(function () {
                $("input[name='koronaforma_egyeb']").focus();
            });
            $("input[name='koronaforma_egyeb']").off().on("change", function () {
                fa.koronaFormaEgyeb = $("input[name='koronaforma_egyeb']").val();
                if (fa.koronaFormaEgyeb.length > 0) {
                    $("#nextSlideButton_5").show();
                } else {
                    $("#nextSlideButton_5").hide();
                }
            });
        } else {
            $("#koronaFormaEgyebDIV").hide();
            $("#step_5").hide(function () {
                $("#step_6").show();
                step6();
            });
        }
    });
    $("#nextSlideButton_5").off().on("click", function () {
        $("#step_5").hide(function () {
            $("#step_6").show();
            step6();
        });
    });
}

function step6() {
    farogzitVerem.push(6);
    $('input[name=koronaatmero]').focus();
    $('input[name=koronaatmero]').off().on("change", function () {
        fa.koronaAtmero = $('input[name=koronaatmero]').val();
        if(fa.koronaAtmero.length > 0){
            $("#miazazatmero").hide();
            $("#nextSlideButton_6").show();
        }else{
            $("#miazazatmero").show();
            $("#nextSlideButton_6").hide();
        }
    });
    $('input[name=koronaHiany]').on("change", function () {
        fa.koronaHiany = $('input[name=koronaHiany]').val();
        $("#hianyAKoronaban").html(fa.koronaHiany);
    });

    $('input[name=koronaElhalt]').on("change", function () {
        fa.koronaElhalt = $('input[name=koronaElhalt]').val();
        $("#elhaltAKoronaban").html(fa.koronaElhalt);
    });

    $('input[name=koronaFeny]').on("change", function () {
        fa.koronaFeny = $('input[name=koronaFeny]').val();
        $("#fenyAKoronaban").html(fa.koronaFeny);
    });

    $("#nextSlideButton_6").off().on("click", function () {
        $("#step_6").hide(function () {
            $("#step_7").show();
            step7();
        });
    });
}

/**
 * Koronában...
 */
function step7() {
    farogzitVerem.push(7);
    $("#nextSlideButton_7").on("click", function () {
        var toMasking = [];
        $('input[name=koronaban]:checked').each(function () {
            var value = $(this).attr("value");
            toMasking.push(value);
        });
        fa.koronaban = mask(toMasking);
        $("#step_7").hide(function () {
            $("#step_8").show();
            step8();
        });
    });
}

/**
 * Koronáalapnál...
 */
function step8() {
    farogzitVerem.push(8);
    $("#nextSlideButton_8").on("click", function () {
        var toMasking = [];
        $('input[name=koronaalapnal]:checked').each(function () {
            var value = $(this).attr("value");
            toMasking.push(value);
        });
        fa.koronaAlapnal = mask(toMasking);
        $("#step_8").hide(function () {
            $("#step_20").show();
            step20();
        });
    });
}

function step20() {
    farogzitVerem.push(20);
    $("input[name='magassag']").focus();
    $("input[name='magassag'], input[name='torzsmagassag']").off().on("change", function () {
        var m = $("input[name='magassag']").val();
        var tm = $("input[name='torzsmagassag']").val();
        if (m.length != 0 && tm.length != 0) {
            $("#nextSlideButton_20").show();
        } else {
            $("#nextSlideButton_20").hide();
        }
    });
    $("#nextSlideButton_20").on("click", function () {
        myApp.alert("Ennyi van még.. A többi fejlesztés alatt áll", "Ennyi");
        console.log(fa);
    });
}

myApp.onPageBeforeInit('farogzites', function (page) {
    $.getJSON("https://irinyi.cloud/varosi_fak/api/?action=Faklista", function (data) {
        var items = [];
        items.push("<option selected disabled>Kérlek válassz</option>");
        items.push("<option value='0'>Nem tudom eldönteni</option>");
        fak[0] = {
            megjegyzes: "A faj meghatározásához segítséget kérsz. Minden más adatot tölts ki, illetve küldj be a fáról képeket is!\nA segítők a kitöltött fa-adatlap alapján meghatározzák majd a fa pontos faját és véglegesíteni fogják a felvitelt!\nNagyon fontos, hogy csak azzal foglalkoznak a segítők, amiknél már csak a faj meghatározása hiányzik!",
            kepek: null
        };
        $.each(data, function (key, val) {
            items.push("<optgroup label='" + val.kategoria + "'>");
            $.each(val.fajok, function (key_faj, val_faj) {
                fak[val_faj.id] = val_faj;
                items.push("<option value='" + val_faj.id + "'>" + val_faj.magyar + " / " + val_faj.latin + "</option>");
            });
            items.push("</optgroup>");
        });
        $("#neve").html(items.join(""));
    });
    fa = {
        auth_token: authenticate.auth_token,
        neptun: authenticate.neptun,
        szektor: authenticate.szektor,
        utca: authenticate.utca,
        felev: authenticate.felev,
        utcanev: null,
        tipus: null,
        fa_fajta: null,
        lat: null,
        lng: null,
        acc: 9999999999,
        timestamp: null,
        image1: null,
        image2: null,
        koronaAllapota: null,
        koronaForma: null,
        koronaFormaEgyeb: null,
        koronaAtmero: null,
        koronaban: null,
        koronaAlapnal: null,
        torzsAllapota: null,
    };
});

myApp.onPageBeforeAnimation('farogzites', function (page) {
    currentPage = "farogzites";
    $("#map-canvas").height($("body").height() / 100 * 50);
    $("#map-canvas").html("");
    watchID = null;
    map = null;
    marker = null;
    circle = null;
    currentStep = 1;
    pontos = false;

    $(".backRogzites").off('click').on("click", function () {
        myApp.alert("Back from page" + currentStep);
    });

    var post = {
        'auth_token': authenticate.auth_token,
        'neptun': authenticate.neptun,
        'szektor': authenticate.szektor,
        'utca': authenticate.utca,
        'felev': authenticate.felev
    };
    $.post("https://irinyi.cloud/varosi_fak/api/?action=Rogzites&step=0", post).done(function (data) {
        if (data.status == 0) {
            logout();
            mainView.router.loadPage('login.html');
            myApp.closePanel();
        }
        fa.utcanev = data.utcanev;
        $("input[name='utcanev']").val(fa.utcanev);
    });
    step1();
});