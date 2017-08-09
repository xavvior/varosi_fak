myApp.onPageBeforeInit('logged', function(page){
    var sidebar = '' +
        '<div class="list-block">' +
        '<ul>' +
        //'<li id="userwelcome">' +
        //'<div class="row" style="height: 90px;line-height: 90px;"><span style="height: 30px;background-color: red;"><img src="img/hdpi.png" height="100%"></span><span style="background-color: orange;">Szarka Tibor Alex</span></div>' +
        //'</li>' +
        '<li><i class="glyphicon glyphicon-user"></i> <span id="nameSide"></span></li>'+
        '<hr>'+
        '<li><a href="#" class="list-button item-link">List Button 1</a></li>' +
        '<li><a href="#" class="list-button item-link">List Button 2</a></li>' +
        '<li><a href="#" class="list-button item-link">List Button 3</a></li>' +
        '</ul>' +
        '';
    $("#left-block").html(sidebar);
});