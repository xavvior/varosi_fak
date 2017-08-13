var fak = new Array();
myApp.onPageBeforeInit('farogzites', function(page){
    $.getJSON( "https://irinyi.cloud/varosi_fak/api/?action=Faklista", function( data ) {
        var items = [];
        items.push("<option selected disabled>Kérlek válassz</option>");
        items.push("<option value='0'>Nem tudom eldönteni, segítséget kérek</option>");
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
    $( "#neve" ).change(function() {
        var value = $( "#neve" ).val();
        console.log(fak[value]);
        $("#treeInformation").show(function(){
            console.log("Betöltve");
        });
    });
});