<?php
/**
 * Plugin Name: TinCaviar Storefront
 * Description: Serve the pre-rendered TinCaviar catalog at its original URLs. Leave other routes to WordPress.
 * Version: 1.0.0
 * Requires PHP: 7.4
 * Update URI: false
 */

defined( 'ABSPATH' ) || exit;

add_filter( 'robots_txt', static function ( $text, $public ) {
    return $public ? rtrim( $text ) . "\nSitemap: " . home_url( '/sitemap.xml' ) . "\n" : $text;
}, 10, 2 );

// Run after the REST API, before the theme or canonical redirects can replace the page.
add_action( 'parse_request', static function ( $wp ) {
    if ( ! in_array( $_SERVER['REQUEST_METHOD'] ?? '', array( 'GET', 'HEAD' ), true ) || is_admin() ) {
        return;
    }
    // Keep WordPress query URLs, previews and editor requests working on the front page.
    if ( array_intersect( array_keys( $_GET ), $wp->public_query_vars ) || is_customize_preview() ) {
        return;
    }

    $home = home_url( '/' );
    $prefix = wp_parse_url( $home, PHP_URL_PATH );
    $path = explode( '?', wp_unslash( $_SERVER['REQUEST_URI'] ), 2 )[0];
    if ( 0 !== strpos( $path, $prefix ) ) {
        return;
    }
    $path = '/' . substr( $path, strlen( $prefix ) );
    $key = preg_replace( '~/index\.html$~', '/', $path );
    if ( '/sitemap.xml' !== $key ) {
        $key = trailingslashit( $key );
    }

    // Only the generated manifest can select a file or a redirect destination.
    $routes = json_decode( file_get_contents( __DIR__ . '/routes.json' ), true );
    $key = $routes['redirects'][ $key ] ?? $key;
    if ( ! isset( $routes['pages'][ $key ] ) ) {
        return;
    }
    if ( $path !== $key ) {
        $query = wp_unslash( $_SERVER['QUERY_STRING'] ?? '' );
        wp_safe_redirect( home_url( $key ) . ( '' === $query ? '' : '?' . $query ), 308 );
        exit;
    }

    $type = '/sitemap.xml' === $key ? 'application/xml' : 'text/html';
    status_header( 200 );
    header( 'Content-Type: ' . $type . '; charset=UTF-8' );
    if ( ! get_option( 'blog_public' ) ) {
        header( 'X-Robots-Tag: noindex, nofollow' );
    }
    if ( 'HEAD' !== $_SERVER['REQUEST_METHOD'] ) {
        $document = json_decode( file_get_contents( __DIR__ . '/' . $routes['pages'][ $key ] ), true );
        echo strtr( $document, array(
            '@@HOME@@/'   => esc_url( $home ),
            '@@ASSETS@@/' => esc_url( plugins_url( $routes['assets'], __FILE__ ) ),
        ) );
    }
    exit;
}, 20 );
