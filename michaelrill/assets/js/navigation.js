/**
 * Mobile navigation toggle.
 *
 * @package MichaelRill
 */
( function() {
	const header = document.querySelector( '.site-header' );
	const button = header && header.querySelector( '.menu-toggle' );
	const menu = document.getElementById( 'site-menu' );
	if ( ! button || ! menu ) {
		return;
	}

	function setOpen( open ) {
		header.classList.toggle( 'menu-open', open );
		button.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
	}

	button.addEventListener( 'click', function() {
		setOpen( ! header.classList.contains( 'menu-open' ) );
	} );

	// Escape closes the menu and returns focus to its button.
	document.addEventListener( 'keydown', function( event ) {
		if ( 'Escape' === event.key && header.classList.contains( 'menu-open' ) ) {
			setOpen( false );
			button.focus();
		}
	} );

	// A tap or click outside the header closes it.
	document.addEventListener( 'click', function( event ) {
		if ( header.classList.contains( 'menu-open' ) && ! header.contains( event.target ) ) {
			setOpen( false );
		}
	} );

	// Growing past the breakpoint shows the desktop row, so drop the open state.
	window.matchMedia( '(min-width: 901px)' ).addEventListener( 'change', function( event ) {
		if ( event.matches ) {
			setOpen( false );
		}
	} );
} )();

/* Dark mode: auto (time-based), manual toggle, localStorage persistence */
( function() {
	var root = document.documentElement;
	var STORAGE_KEY = 'michaelrill-theme';

	function isDaytime() {
		var h = new Date().getHours();
		return h >= 7 && h < 20;
	}

	function getAutoTheme() {
		if ( window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ) {
			return 'dark';
		}
		return isDaytime() ? 'light' : 'dark';
	}

	var btn = document.querySelector( '.theme-toggle' );

	function applyTheme( theme ) {
		root.setAttribute( 'data-theme', theme );
		if ( btn ) {
			btn.setAttribute( 'aria-pressed', theme === 'dark' ? 'true' : 'false' );
		}
	}

	// On load: check stored preference, otherwise auto-detect.
	var stored = localStorage.getItem( STORAGE_KEY );
	if ( stored ) {
		applyTheme( stored );
	} else {
		applyTheme( getAutoTheme() );
	}

	// Toggle button.
	if ( btn ) {
		btn.addEventListener( 'click', function() {
			var current = root.getAttribute( 'data-theme' ) || 'light';
			var next = current === 'dark' ? 'light' : 'dark';
			applyTheme( next );
			localStorage.setItem( STORAGE_KEY, next );
		} );
	}

	// Respect OS-level preference changes.
	if ( window.matchMedia ) {
		window.matchMedia('(prefers-color-scheme: dark)').addEventListener( 'change', function( e ) {
			if ( ! localStorage.getItem( STORAGE_KEY ) ) {
				applyTheme( e.matches ? 'dark' : 'light' );
			}
		} );
	}
} )();
