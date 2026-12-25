// The home page. Every loop is already in the page; the button brings out six more at a time.
// How many are out is kept with the page's place in the browser's history, so Back returns to the same grid.
(function(){
	var button = document.getElementById('load-more-btn');
	var waiting = Array.prototype.slice.call(document.querySelectorAll('.collection__item[hidden]'));
	var shown = 0;

	function show(count){
		waiting.splice(0, count).forEach(function(item){ item.hidden = false; });
		shown += count;
		if(!waiting.length){ button.remove(); }
	}

	if(history.state && history.state.shown){ show(history.state.shown); }

	button.addEventListener('click', function(){
		var first = waiting[0];
		show(6);
		first.querySelector('a').focus({ preventScroll: true });
		history.replaceState({ shown: shown }, '');
	});
})();
