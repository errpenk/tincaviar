<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

// Only replace ranges selected by the compiler, never arbitrary matching words
// or markup. Ranges refer to the unmodified UTF-8 bytes of a single template.
function edit_fields( $html, $slug, $records, $shell_only ) {
    $file = routes()['bindings'][ $slug ];
    $ranges = json_decode( file_get_contents( __DIR__ . '/' . $file ), true );
    $out = '';
    $pos = 0;
    $base = seeds()['records'];
    foreach ( $ranges as list( $start, $length, $owner, $key, $kind ) ) {
        if ( ! isset( $records[ $owner ] ) || ( $shell_only && '@global' !== $owner ) ) {
            continue;
        }
        $old = $base[ $owner ]['fields'][ $key ]['value'] ?? $base[ $owner ][ $key ] ?? null;
        $value = $records[ $owner ]['fields'][ $key ]['value'] ?? $records[ $owner ][ $key ] ?? $old;
        if ( $old === $value ) {
            // Retain a custom label once it has been edited explicitly.
            $linked = $base[ $owner ]['fields'][ $key ]['reference'] ?? '';
            if ( $linked && isset( $records[ $linked ] ) && $base[ $linked ]['name'] !== $records[ $linked ]['name'] ) {
                $value = $records[ $linked ]['name'];
            } elseif ( 'product' === $base[ $owner ]['type'] && $base[ $owner ]['name'] !== $records[ $owner ]['name'] &&
                in_array( $base[ $owner ]['fields'][ $key ]['kind'] ?? '', array( 'text', 'textarea' ), true ) &&
                false !== strpos( $old, $base[ $owner ]['name'] ) ) {
                $value = str_replace( $base[ $owner ]['name'], $records[ $owner ]['name'], $old );
            } else {
                continue;
            }
        }
        if ( 'url' === $kind ) {
            $value = '/' === substr( $value, 0, 1 ) ? '@@HOME@@/' . ltrim( $value, '/' ) : esc_url_raw( $value );
        } elseif ( 'tel' === $kind ) {
            $value = 'tel:+' . preg_replace( '/\D/', '', $value );
        } elseif ( 'whatsapp' === $kind ) {
            $query = wp_parse_url( substr( $html, $start, $length ), PHP_URL_QUERY );
            $value = 'https://wa.me/' . preg_replace( '/\D/', '', $value ) . ( $query ? '?' . $query : '' );
        } elseif ( 'email' === $kind ) {
            $value = 'mailto:' . sanitize_email( $value );
        }
        $out .= substr( $html, $pos, $start - $pos ) . ( 'text' === $kind ? esc_html( $value ) : esc_attr( $value ) );
        $pos = $start + $length;
    }
    return $out . substr( $html, $pos );
}

// Keep the original framing and labels of existing editorial photos.
function featured_gallery( $html, $record, $old ) {
    preg_match_all( '~<figure class="shot[^"]*"[^>]*>.*?</figure>~s', $html, $originals );
    $figures = $controls = '';
    $sources = array_column( $old['gallery'], 'src' );
    foreach ( $record['gallery'] as $i => $item ) {
        $src = esc_attr( $item['src'] );
        $alt = esc_attr( $item['alt'] ?: $record['name'] );
        $title = $item['title'] ?: $item['alt'];
        $caption = $item['caption'];
        $j = array_search( $item['src'], $sources, true );
        $cover = 0 === $i && 'custom' !== $record['model'];
        // Keep the framing and source credit when a caption is edited or an
        // original picture moves to another slot in the gallery.
        $frame = false !== $j ? $originals[0][ $j ] : '';
        $loading = $cover ? 'eager' : 'lazy';
        if ( $frame ) {
            $frame = preg_replace( '~<(?:small|figcaption)\b.*$~s', '', $frame );
            $frame = preg_replace( '~loading="[^"]+"~', 'loading="' . $loading . '"', $frame );
            if ( $item['alt'] !== $old['gallery'][ $j ]['alt'] ) {
                $frame = preg_replace_callback( '~alt="[^"]*"~', static function () use ( $alt ) {
                    return 'alt="' . $alt . '"';
                }, $frame );
            }
        } else {
            $frame = '<figure class="shot rendered"><img loading="' . $loading . '" src="' . $src . '" alt="' . $alt . '">';
        }
        $figures .= $frame;
        $figures .= $cover ? '<small class="cover-label">' . esc_html( $title ) . '</small>' :
            '<figcaption><h2>' . esc_html( $title ) . '</h2>' . ( $caption ? '<p>' . esc_html( $caption ) . '</p>' : '' ) . '</figcaption>';
        $figures .= '</figure>';
        $controls .= '<button class="bare" aria-label="Mostra ' . esc_attr( $title ) . '" data-index="' . $i . '"></button>';
    }
    $html = preg_replace_callback( '~<div class="film">.*?</figure></div>~s', static function () use ( $figures ) {
        return '<div class="film">' . $figures . '</div>';
    }, $html, 1 );
    return preg_replace_callback( '~<div class="photo-track">.*?</div>~s', static function () use ( $controls ) {
        return '<div class="photo-track">' . $controls . '</div>';
    }, $html, 1 );
}

require_once __DIR__ . '/variants.php';

// Only the packaged cover has matching mobile files. After an editor replaces
// it, keep the same eager or deferred img and let every screen use that URL.
function current_renditions( $html ) {
    return preg_replace_callback(
        '~(?:<source\b(?=[^>]*\sdata-width="\d+")[^>]*>\s*)+(?=<img\b[^>]*\s(?:src|data-cover)="([^"]*)")~',
        static function ( $match ) {
            $builtin = preg_match( '~srcset="@@ASSETS@@/responsive/\d+(/images/[^"]+)"~', $match[0], $path );
            return $builtin && '@@ASSETS@@' . $path[1] === $match[1] ? $match[0] : '';
        },
        $html
    );
}

function render_page( $record, $records ) {
    $slug = $record['slug'];
    $base = seeds()['records'];
    $old = $base[ $slug ] ?? null;
    $source = $old ? $slug : ( 'article' === $record['type'] ? 'blog/caviar-tin-sizes' : 'fish-roe-tins' );
    $html = edit_fields( document( $source ), $source, $records, ! $old );
    if ( ! $old ) {
        if ( 'gift' === ( $record['model'] ?? '' ) ) {
            $html = str_replace( '<body>', '<body data-print>', $html );
        }
        $html = str_replace( 'data-quote="fish-roe-tins"', 'data-quote="' . esc_attr( $slug ) . '"', $html );
        $inner = new_main( $record, $records );
        $html = preg_replace_callback( '~<main id="main">.*?</main>~s', static function () use ( $inner ) {
            return '<main id="main">' . $inner . '</main>';
        }, $html );
    } elseif ( 'article' === $record['type'] && $old['body'] !== $record['body'] ) {
        $html = preg_replace_callback( '~<div class="prose">.*?</div><aside>~s', static function () use ( $record ) {
            return '<div class="prose">' . catalog_body( $record['body'] ) . '</div><aside>';
        }, $html, 1 );
    } elseif ( 'product' === $record['type'] ) {
        if ( $old['name'] !== $record['name'] ) {
            $html = str_replace( rawurlencode( $old['name'] ), rawurlencode( $record['name'] ), $html );
            $photos = array_column( $old['gallery'], null, 'src' );
            foreach ( $record['gallery'] as &$photo ) {
                foreach ( array( 'alt', 'title', 'caption' ) as $label ) {
                    if ( isset( $photo[ $label ] ) && $photo[ $label ] === ( $photos[ $photo['src'] ][ $label ] ?? null ) ) {
                        $photo[ $label ] = str_replace( $old['name'], $record['name'], $photo[ $label ] );
                    }
                }
            }
            unset( $photo );
        }
        if ( $old['gallery'] != $record['gallery'] ) {
            $html = in_array( $record['model'], array( 'empty', 'custom', 'gift' ), true )
                ? featured_gallery( $html, $record, $old ) : brief_gallery( $html, $record );
        }
    }
    $html = catalog_html( $html, $record, $records );
    $html = current_renditions( $html );
    $html = metadata( $html, $record, $records );
    $changes = edited_variants( $records );
    if ( $changes ) {
        $html = apply_variants( $html, $changes );
    }
    return storefront_changes( $html, $records, $changes );
}
