var kapcsolat = [
    {
        pozicio: 'Lead Developer',
        name: 'Szarka Tibor Alex',
        email: 'szarka@inf.u-szeged.hu',
        web: 'https://irinyi.cloud'
    },
    {
        pozicio: 'Developer',
        name: 'Szabó Levente',
        email: '',
        web: ''
    },
    {
        pozicio: 'Oktató',
        name: 'Dr. Gulyás Ágnes',
        email: 'agulyas@geo.u-szeged.hu',
        web: 'http://www2.sci.u-szeged.hu/eghajlattan/gulyas.htm'
    },
    {
        pozicio: 'Tutor',
        name: 'Győri Zsuzsa',
        email: 'gyorizsa@gmail.com',
        web: 'http://www2.sci.u-szeged.hu/eghajlattan/gyori_zs.htm'
    },
    {
        pozicio: 'Tutor',
        name: 'Csete Ákos Kristóf',
        email: '',
        web: ''
    }
];
myApp.onPageBeforeInit('kapcsolat', function(page){
    var items = [];
    $.each( kapcsolat, function( key, val ) {
        console.log(val);
        items.push( '<li><div class="item-content">'+val.pozicio+'</div></li>' );
        items.push( '<li><div class="item-content"><div class="item-media"><i class="glyphicon glyphicon-user"></i></div><div class="item-inner"><div class="item-input"><input type="text" value="'+val.name+'" readonly="readonly"></div> </div> </div> </li>' );
        if(val.email != null && val.email.length > 0)
            items.push('<li><div class="item-content"> <div class="item-media"> <i class="glyphicon glyphicon-envelope"></i></div> <div class="item-inner"> <a href="#" class="button button-raised disabled" style="font-weight: 800;">'+val.email+'</a> </div> </div> </li>');
        if(val.web != null && val.web.length>0)
            items.push('<li><div class="item-content"> <div class="item-media"> <i class="glyphicon glyphicon-globe"></i></div> <div class="item-inner"> <a href="#" onclick="window.open(\''+val.web+'\', \'_system\');" class="button button-fill button-raised">Weboldal megnyitása</a> </div> </div> </li>');


    });
    $( "#kozremukodok" ).html(items.join(""));

});