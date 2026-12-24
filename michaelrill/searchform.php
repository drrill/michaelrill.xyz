<?php
/**
 * Custom search form with rounded input.
 *
 * @package MichaelRill
 */

// Unique per form: the header and the 404 / no-results pages can show two forms at once.
$michaelrill_search_id    = wp_unique_id( 'search-field-' );
$michaelrill_search_label = ! empty( $args['aria_label'] ) ? $args['aria_label'] : '';
?>
<form role="search" method="get" class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>"<?php echo $michaelrill_search_label ? ' aria-label="' . esc_attr( $michaelrill_search_label ) . '"' : ''; ?>>
	<label class="screen-reader-text" for="<?php echo esc_attr( $michaelrill_search_id ); ?>"><?php esc_html_e( 'Search', 'michaelrill' ); ?></label>
	<input type="search"
		id="<?php echo esc_attr( $michaelrill_search_id ); ?>"
		class="search-field"
		placeholder="<?php esc_attr_e( 'Search', 'michaelrill' ); ?>"
		value="<?php echo get_search_query(); ?>"
		name="s"
		required />
	<?php // Enter submits; the hidden button is kept for assistive tech but skipped by Tab, since it is invisible. ?>
	<button type="submit" class="search-submit" tabindex="-1">
		<span class="screen-reader-text"><?php esc_html_e( 'Search', 'michaelrill' ); ?></span>
	</button>
</form>
