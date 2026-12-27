<?php
/**
 * Plugin Name: TinCaviar Storefront
 * Description: 在 WordPress 管理 TinCaviar 产品、页面、文章与全站设置，沿用原有前端。
 * Version: 2.2.0
 * Requires PHP: 7.4
 * Update URI: false
 */
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

function routes() {
    static $routes;
    return $routes ?? ( $routes = json_decode( file_get_contents( __DIR__ . '/routes.json' ), true ) );
}

function seeds() {
    static $data;
    return $data ?? ( $data = json_decode( file_get_contents( __DIR__ . '/records.json' ), true ) );
}

function asset_root() {
    return plugins_url( routes()['assets'], __FILE__ );
}

function route_url( $slug ) {
    return home_url( in_array( $slug, array( '@home', '@global' ), true ) ? '/' : '/' . $slug . '/' );
}

function document( $slug ) {
    $path = '@home' === $slug ? '/' : ( 'sitemap.xml' === $slug ? '/sitemap.xml' : '/' . $slug . '/' );
    $file = routes()['pages'][ $path ] ?? '';
    return $file ? json_decode( file_get_contents( __DIR__ . '/' . $file ), true ) : '';
}

require_once __DIR__ . '/migration.php';
require_once __DIR__ . '/records.php';
require_once __DIR__ . '/catalog.php';
require_once __DIR__ . '/render.php';
require_once __DIR__ . '/metadata.php';
require_once __DIR__ . '/bag.php';
require_once __DIR__ . '/mail.php';

add_filter( 'robots_txt', static function ( $text, $public ) {
    return $public ? rtrim( $text ) . "\nSitemap: " . home_url( '/sitemap.xml' ) . "\n" : $text;
}, 10, 2 );

// Run after REST routing. Only storefront slugs can select a document.
add_action( 'parse_request', static function ( $wp ) {
    if ( ! in_array( $_SERVER['REQUEST_METHOD'] ?? '', array( 'GET', 'HEAD' ), true ) || is_admin() ||
        array_intersect( array_keys( $_GET ), $wp->public_query_vars ) || is_customize_preview() ) {
        return;
    }
    $home = home_url( '/' );
    $prefix = wp_parse_url( $home, PHP_URL_PATH );
    $path = explode( '?', wp_unslash( $_SERVER['REQUEST_URI'] ), 2 )[0];
    if ( 0 !== strpos( $path, $prefix ) ) {
        return;
    }
    $path = '/' . substr( $path, strlen( $prefix ) );
    $map = '/sitemap.xml' === $path;
    $csv = '/downloads/tincaviar-formats.csv' === $path;
    $key = trailingslashit( preg_replace( '~/index\.html$~', '/', $path ) );
    $key = routes()['redirects'][ $key ] ?? $key;
    $slug = '/' === $key ? '@home' : trim( $key, '/' );
    if ( ! $map && ! $csv && '@home' !== $slug && ! preg_match( '~^(?:blog/)?[a-z0-9-]+$~D', $slug ) ) {
        return;
    }
    $records = published_records();
    if ( ! $map && ! $csv ) {
        if ( ! isset( $records[ $slug ] ) ) {
            if ( ! isset( routes()['pages'][ $key ] ) ) {
                return;
            }
            // A retired page, including the homepage, must not reveal a theme fallback.
            status_header( 404 );
            nocache_headers();
            exit;
        }
        if ( $path !== $key ) {
            $query = wp_unslash( $_SERVER['QUERY_STRING'] ?? '' );
            wp_safe_redirect( home_url( $key ) . ( '' === $query ? '' : '?' . $query ), 308 );
            exit;
        }
    }

    $type = $map ? 'application/xml' : ( $csv ? 'text/csv' : 'text/html' );
    status_header( 200 );
    header( 'Content-Type: ' . $type . '; charset=UTF-8' );
    if ( $csv ) {
        header( 'Content-Disposition: attachment; filename="tincaviar-formats.csv"' );
    }
    if ( preview_id() || ! get_option( 'blog_public' ) ) {
        header( 'X-Robots-Tag: noindex, nofollow' );
    }
    nocache_headers();
    if ( 'HEAD' !== $_SERVER['REQUEST_METHOD'] ) {
        $output = $csv ? format_csv( $records ) : ( $map ? sitemap( $records ) : render_page( $records[ $slug ], $records ) );
        if ( ! $csv && ! $map ) {
            $back = route_url( $slug );
            $session = is_user_logged_in() ? bag_account( $back ) :
                '<meta name="tc-login" content="' . esc_url( wp_login_url( $back ) ) . '">';
            $output = str_replace( '</head>', $session . '</head>', $output );
        }
        echo strtr( $output, array( '@@HOME@@/' => esc_url( $home ), '@@ASSETS@@/' => esc_url( asset_root() ) ) );
    }
    exit;
}, 20 );
