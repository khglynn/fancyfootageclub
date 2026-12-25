// A loop's own page.
//   left / right   previous and next loop        up     the library
//   down           download this one             space  pause and play
(function(){
	var vid = document.getElementById('preview-vid');
	var play = document.querySelector('.preview__play');
	var progress = document.getElementById('bgVidProgress');
	var shelves = document.querySelectorAll('.preview__header, .preview__artist, .preview__download');
	var wide = matchMedia('(min-width: 600px)');
	var calm = matchMedia('(prefers-reduced-motion: reduce)');

	// The clip. An iPhone in Low Power Mode won't start one by itself, and somebody who asks for less
	// motion shouldn't be handed one, so both get the still and a play key.
	function start(){
		var playing = vid.play();
		if(playing && playing.catch){ playing.catch(function(){ play.hidden = !vid.paused; }); }
	}
	function toggle(){ if(vid.paused){ start(); } else { vid.pause(); } }

	vid.addEventListener('playing', function(){ play.hidden = true; });
	vid.addEventListener('pause', function(){ play.hidden = false; });
	vid.addEventListener('click', toggle);
	play.addEventListener('click', start);
	if(calm.matches){ vid.removeAttribute('autoplay'); vid.pause(); play.hidden = false; }
	else if(vid.paused){ start(); }

	function loaded(){
		if(!vid.buffered.length || !vid.duration){ return; }
		progress.value = Math.round(vid.buffered.end(vid.buffered.length - 1) / vid.duration * 100);
	}
	vid.addEventListener('progress', loaded);
	vid.addEventListener('canplaythrough', loaded);

	// Over the previous and next shelves, the others slide away. Only for a mouse: a tap would leave them gone.
	if(matchMedia('(hover: hover)').matches){ document.querySelectorAll('.preview__nav > div').forEach(function(side){
		side.addEventListener('mouseenter', function(){ shelves.forEach(function(s){ s.classList.add('hidden'); }); });
		side.addEventListener('mouseleave', function(){ shelves.forEach(function(s){ s.classList.remove('hidden'); }); });
	}); }

	// Back from another page, the browser can hand this one over exactly as it was left.
	addEventListener('pageshow', function(e){
		if(!e.persisted){ return; }
		shelves.forEach(function(s){ s.classList.remove('hidden'); });
		if(!calm.matches){ start(); }
	});

	// The keyboard. A key held with Command, Control, Option or Shift belongs to the browser (Command and
	// left is Back). Down only downloads where the clip fills the window: on a small one it scrolls the page.
	document.addEventListener('keydown', function(e){
		if(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.repeat){ return; }
		var link = { ArrowLeft: '.prev a', ArrowRight: '.next a', ArrowDown: '.preview__download a[download]' }[e.key];
		if(e.key === ' ' && !e.target.closest('a, button')){ e.preventDefault(); toggle(); }
		else if(e.key === 'ArrowUp' && wide.matches){ e.preventDefault(); location.href = '/library/'; }
		else if(link && (e.key !== 'ArrowDown' || wide.matches)){
			link = document.querySelector(link);
			if(link){ e.preventDefault(); link.click(); }
		}
	});
})();
