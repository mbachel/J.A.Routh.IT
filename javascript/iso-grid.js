$(document).ready(function() {
    //initializing isotope
    var $grid = $('.grid').isotope({
        itemSelector: '.grid-item',
        layoutMode: 'fitRows',
        sortBy: 'nosort',
        getSortData: {
            name: '.name',
            price: function(itemElem) {
                var text = $(itemElem).find('.price').text();
                var num = parseFloat(text.replace(/[^0-9.]/g, '')); // removes $ and /hr
                return num || 0;
            },
            nosort: function() { return 0; }
        }
    });

    //set filter on button click
    $('#filters').on('click','button', function() {
        var filterValue = $(this).attr('data-filter');
        $grid.isotope({ filter: filterValue });
    });

    //set sort on button click
    $('#sort').on('click', 'button', function() {
        var sortByValue = $(this).attr('data-sort-by');
        $grid.isotope({ sort: sortByValue });
    });

    //setting the clicked buttons to different class
    $('.buttons').each( function(i, buttons) {
        var $buttons = $(buttons);
        $buttons.on('click', 'button', function() {
            $buttons.find('.pressed').removeClass('pressed');
            $(this).addClass('pressed');
        });
    });
});