// The artists' page: the upload sheet opens over it, and closes with its own button or Escape.
(function(){
	var open = document.getElementById('formTrigger');
	var popup = document.querySelector('.popup');
	var close = popup.querySelector('.popup__exit');

	function show(on){
		document.body.classList.toggle('noscroll', on);
		popup.classList.toggle('popup--hidden', !on);
		document.querySelectorAll('body > main, body > header, body > footer').forEach(function(part){ part.inert = on; });
		(on ? close : open).focus({ preventScroll: true });
	}
	open.addEventListener('click', function(){ show(true); });
	close.addEventListener('click', function(){ show(false); });
	document.addEventListener('keydown', function(e){
		if(e.key === 'Escape' && !popup.classList.contains('popup--hidden')){ show(false); }
	});
})();
