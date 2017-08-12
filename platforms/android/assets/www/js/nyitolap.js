myApp.onPageBeforeInit('nyitolap', function(page){
    var sidebar = '' +
        '<div class="list-block">' +
        '<ul>' +
        '<li><span class="list-button"><i class="glyphicon glyphicon-user"></i> '+user.name+'</span></li>'+
        '<hr>'+
        '<li><a href="ujfarogzites.html" class="list-button item-link"><i class="glyphicon glyphicon-plus"></i> Új fa rögzítése</a></li>' +
        '<li><a href="#" class="list-button item-link"><i class="glyphicon glyphicon-floppy-saved"></i> Rögzített fák</a></li>' +
        '<li><a href="#" class="list-button item-link"><i class="glyphicon glyphicon-floppy-remove"></i> Piszkozatok</a></li>' +
        '<hr>'+
        '<li><a href="nyitolap.html" class="list-button item-link"><i class="glyphicon glyphicon-globe"></i> Nyitólap</a></li>' +
        '<li><a href="segedletek.html" class="list-button item-link"><i class="glyphicon glyphicon-flash"></i> Segédletek</a></li>' +
        '<li><a href="adategyeztetes2.html" class="list-button item-link"><i class="glyphicon glyphicon-cog"></i> Adategyeztetés</a></li>' +
        '<li id="menuLogout"><a href="#" class="list-button item-link"><i class="glyphicon glyphicon-off"></i> Kijelentkezés</a></li>' +
        '<hr>' +
        '<li><a href="kapcsolat.html" class="list-button item-link"><i class="glyphicon glyphicon-envelope"></i> Kapcsolat</a></li>' +
        '</ul>' +
        '';
    $("#left-block").html(sidebar);
    $("li").on("click", function(){
        myApp.closePanel();
    });
    $("#menuLogout").on("click", function(){
        myApp.confirm("Biztos szeretne kijelentkezni? A nem mentett adatok elvesznek!", "Kijelentkezés megerősítése", function(){
            $.ajax( "https://irinyi.cloud/varosi_fak/api/?action=Login&action2=logout&auth="+authenticate.auth_token+"&neptun="+authenticate.neptun+"&felev="+authenticate.felev )
                .done(function(replyLogout) {
                    if(replyLogout.code==1){
                        logout();
                        mainView.router.loadPage('login.html');
                        myApp.closePanel();
                    }
                });
        }, function(){});
    });
});

myApp.onPageBeforeAnimation('nyitolap', function(page){
    $("#nameAltalanos").html(user.name);
    $("#emailAltalanos").html(user.email);
    $("#neptunAltalanos").html(authenticate.neptun);
    $("#felevAltalanos").html(authenticate.felev);
    $("#szektorAltalanos").html(authenticate.szektor);
    $("#utcaAltalanos").html(authenticate.utca);
    $("#versionAltalanos").html(server.version);
    $("#offlineAltalanos").html(server.offlinemode ? "Offline mód támogatott, internetkapcsolat nem szükséges csak a szinkronizáláshoz, amikor a változtatások felkerülnek a szerverre.":"Az offline mód jelenleg nem engedélyezett, a szoftver használatához folyamatos, de minimális internetkapcsolat szükséges.");
    $("#felevStatusAltalanos").html(authenticate.felevStatus ? "Aktív":"Archivum");
    $("#felevInformaciokAltalanos").html(authenticate.felevInformaciok != "null" ? authenticate.felevInformaciok:"Jelenleg nincsenek kihirdetve információk a félévvel kapcsolatban.");
});