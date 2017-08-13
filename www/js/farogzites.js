var fak = new Array();
var currentSelected = null;

var fa = {
    'auth_token': authenticate.auth_token,
    'neptun': authenticate.neptun,
    'szektor': authenticate.szektor,
    'utca': authenticate.utca,
    'felev': authenticate.felev,
    'fa_fajta': null
};

myApp.onPageBeforeAnimation('farogzites', function(page){
    $.post( "https://irinyi.cloud/varosi_fak/api/?action=Rogzites&step=0", post ).done(function( data ) {
        console.log(data);
    });

});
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
                $("#step_2").show();
            });
        });

    });
});