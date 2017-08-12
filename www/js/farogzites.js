myApp.onPageBeforeInit('farogzites', function(page){
    $.getJSON( "https://irinyi.cloud/varosi_fak/api/?action=Faklista", function( data ) {
        var items = [];
        items.push("<option selected disabled>Kérlek válassz</option>");
        $.each( data, function( key, val ) {
            items.push( "<option value='"+val.szektor_kod+"/"+val.utca_kod+"'>"+val.utca_nev+"</option>" );
        });
        $( "#szektorutca" ).html(items.join(""));
    });
});