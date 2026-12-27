<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

function sitemap( $records ) {
    $paths = array_diff_key( $records, array( '@global' => true ) );
    $rows = array( '<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' );
    foreach ( $paths as $slug => $record ) {
        $rows[] = '  <url><loc>@@HOME@@/' . ( '@home' === $slug ? '' : esc_html( $slug ) . '/' ) . '</loc></url>';
    }
    $rows[] = '</urlset>';
    return implode( "\n", $rows ) . "\n";
}

function public_json( $data ) {
    return wp_json_encode( $data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
}

function metadata( $html, $record, $records ) {
    $slug = $record['slug'];
    $base = seeds()['records'];
    $old = $base[ $slug ] ?? null;
    $email = $records['@global']['fields']['email_sales']['value'] ?? 'info@tincaviar.com';
    $telephone = '+' . preg_replace( '/\D/', '', $records['@global']['fields']['phone_sales']['value'] ?? $base['@global']['fields']['phone_sales']['value'] );
    $list = isset( seeds()['collections'][ $slug ] );
    $members = $list ? catalog_members( $record, $records ) : array();
    $changed = $list && $members !== seeds()['collections'][ $slug ];
    foreach ( $members as $id ) {
        $changed = $changed || ( $base[ $id ]['name'] ?? '' ) !== $records[ $id ]['name'];
    }
    if ( ! $changed && $old == $record && 'info@tincaviar.com' === $email && '+39335304243' === $telephone ) {
        return $html;
    }
    list( $head, $body ) = explode( '</head>', $html, 2 );
    $name = $record['name'];
    $title = $record['title'] ?: $name . ' | TinCaviar';
    $description = $record['description'] ?: ( ( $record['summary'] ?? '' ) ?: $name );
    $url = '@@HOME@@/' . ( '@home' === $slug ? '' : $slug . '/' );
    $image = catalog_image( $record );
    $new = ! $old;
    if ( $new ) {
        $template = 'article' === $record['type'] ? 'blog/caviar-tin-sizes' : 'fish-roe-tins';
        $head = str_replace( '@@HOME@@/' . $template . '/', $url, $head );
    }
    $replace_image = $new || $old['cover'] !== $record['cover'];
    $head = preg_replace_callback( '~<title>.*?</title>~s', static function () use ( $title ) {
        return '<title>' . esc_html( $title ) . '</title>';
    }, $head );
    $head = preg_replace_callback( '~<meta (name|property)="((?:og:|twitter:)?(?:title|description|image))" content="[^"]*">~',
        static function ( $m ) use ( $title, $description, $image, $replace_image ) {
            $type = substr( strrchr( ':' . $m[2], ':' ), 1 );
            if ( 'image' === $type && ! $replace_image ) {
                return $m[0];
            }
            $value = 'image' === $type ? $image : ( 'title' === $type ? $title : $description );
            return $value ? '<meta ' . $m[1] . '="' . $m[2] . '" content="' . esc_attr( $value ) . '">' : '';
        }, $head );
    $head = preg_replace_callback( '~<script type="application/ld\+json">(.*?)</script>~s',
        static function ( $m ) use ( $records, $record, $name, $title, $description, $email, $telephone, $members, $replace_image, $image ) {
            $data = json_decode( $m[1], true );
            foreach ( $data['@graph'] as &$item ) {
                switch ( $item['@type'] ) {
                    case 'Organization':
                        $item['email'] = $email;
                        $item['telephone'] = $telephone;
                        break;
                    case 'ItemList':
                        $item['name'] = $name;
                        $item['itemListElement'] = array();
                        $item['numberOfItems'] = count( $members );
                        foreach ( $members as $i => $key ) {
                            $item['itemListElement'][] = array( '@type' => 'ListItem', 'position' => $i + 1,
                                'name' => $records[ $key ]['name'], 'url' => '@@HOME@@/' . $key . '/' );
                        }
                        break;
                    case 'BreadcrumbList':
                        $items = &$item['itemListElement'];
                        $items[ count( $items ) - 1 ]['name'] = $name;
                        if ( 'product' === $record['type'] && isset( $items[2] ) ) {
                            $parent = false === strpos( $record['group'], '-' ) ? 'caviar-tins' : $record['group'];
                            if ( isset( $records[ $parent ] ) ) {
                                $items[1]['name'] = $records[ $parent ]['name'];
                                $items[1]['item'] = '@@HOME@@/' . $parent . '/';
                            }
                        }
                        unset( $items );
                        break;
                    case 'Product':
                        $item['name'] = $name;
                        $item['description'] = $record['fields']['product_summary']['value'] ?? $description;
                        $images = array_column( $record['gallery'], 'src' );
                        if ( $images || $image ) {
                            $item['image'] = $images ?: array( $image );
                        } else {
                            unset( $item['image'] );
                        }
                        break;
                    case 'BlogPosting':
                    case 'WebPage':
                    case 'AboutPage':
                    case 'ContactPage':
                    case 'CollectionPage':
                        if ( 'BlogPosting' === $item['@type'] ) {
                            $item['headline'] = $name;
                        } else {
                            $item['name'] = $title;
                        }
                        $item['description'] = $description;
                        if ( $replace_image ) {
                            unset( $item['image'] );
                            if ( $image ) {
                                $item['image'] = $image;
                            }
                        }
                        break;
                }
            }
            return '<script type="application/ld+json">' . public_json( $data ) . '</script>';
        }, $head );
    return $head . '</head>' . $body;
}

// The packaging selector is independent of the product grid. Its buttons
// load models without leaving the page, so redirecting href alone would keep
// an unpublished model selectable and redirect its CTA to the same page.
function available_packaging( $html, $records ) {
    $models = array(
        'custom' => 'custom-caviar-tins',
        'empty' => 'empty-caviar-tins',
        'gift' => 'caviar-gift-boxes',
    );
    $available = array_intersect( $models, array_keys( $records ) );
    if ( $models === $available ) {
        return $html;
    }
    if ( ! $available ) {
        $html = preg_replace( '~<section class="choice" id="products">.*?</section>~s', '', $html );
        return preg_replace( '~<a [^>]*href="[^"]*/caviar-tins/#products"[^>]*>.*?</a>~s', '', $html );
    }
    if ( false === strpos( $html, '<section class="choice" id="products">' ) ) {
        return $html;
    }
    foreach ( array_diff( $models, $available ) as $model => $slug ) {
        $html = preg_replace( '~<a [^>]*data-choice="' . $model . '"[^>]*>.*?</a>~s', '', $html );
    }
    if ( ! isset( $available['custom'] ) ) {
        $model = array_key_first( $available );
        $slug = $available[ $model ];
        $label = 'empty' === $model ? 'Scopri le lattine vuote' : 'Scopri i cofanetti';
        $image = 'empty' === $model ? 'campaign/shell' : 'gift-preview';
        $html = str_replace( 'class="model-view" data-model="custom"', 'class="model-view" data-model="' . $model . '"', $html );
        $html = preg_replace_callback( '~<img class="model-still"[^>]*>~', static function () use ( $image, $records, $slug ) {
            return '<img class="model-still" loading="lazy" src="@@ASSETS@@/images/' . $image . '.webp" alt="' . esc_attr( $records[ $slug ]['name'] ) . '">';
        }, $html, 1 );
        $html = preg_replace( '~<a class="btn" data-detail [^>]*>.*?</a>~s',
            '<a class="btn" data-detail href="@@HOME@@/' . $slug . '/">' . $label . '</a>', $html );
    }
    return $html;
}

// Send only published changes to the existing on-demand search and quote panels.
function storefront_changes( $html, $records, $changes ) {
    $base = seeds()['records'];
    $removed = array_keys( array_diff_key( $base, $records ) );
    $updates = array();
    foreach ( $records as $key => $record ) {
        if ( '@' === $key[0] ) {
            continue;
        }
        $old = $base[ $key ] ?? array();
        foreach ( array( 'name', 'title', 'description', 'summary', 'subtitle', 'cover', 'category' ) as $field ) {
            if ( ( $old[ $field ] ?? null ) !== ( $record[ $field ] ?? null ) ) {
                $updates[ $key ] = array(
                    'name' => $record['name'], 'image' => catalog_image( $record ),
                    'keywords' => trim( implode( ' ', array( $key, $record['description'], $record['title'], $record['summary'] ?? '', $record['subtitle'] ?? '' ) ) ),
                    'category' => $record['category'] ?? '',
                );
                break;
            }
        }
    }
    $fields = $records['@global']['fields'] ?? array();
    $email = $fields['email_sales']['value'] ?? 'info@tincaviar.com';
    if ( 'info@tincaviar.com' !== $email ) {
        $html = str_replace( 'info@tincaviar.com', esc_attr( $email ), $html );
    }
    $labels = array();
    foreach ( $fields as $id => $field ) {
        $original = $base['@global']['fields'][ $id ];
        if ( ! empty( $original['dialog'] ) && $original['value'] !== $field['value'] ) {
            $labels[ $original['value'] ] = $field['value'];
        }
    }
    if ( ! $updates && ! $removed && ! $changes && ! $labels && 'info@tincaviar.com' === $email ) {
        return $html;
    }
    $html = available_packaging( $html, $records );
    foreach ( $removed as $key ) {
        $fallback = 'article' === $base[ $key ]['type'] ? 'blog' : ( false !== strpos( $base[ $key ]['group'] ?? '', '-' ) ? 'machines-accessories' : 'caviar-tins' );
        $target = '@@HOME@@/' . ( isset( $records[ $fallback ] ) ? $fallback . '/' : '' );
        $html = preg_replace( '~href="(?:(?:\.\.?/)+|@@HOME@@/)' . preg_quote( $key, '~' ) . '/(?:[?#][^"]*)?"~', 'href="' . $target . '"', $html );
        // A retired item must never open the last selected inquiry by mistake.
        $html = preg_replace( '~<button [^>]*data-quote="' . preg_quote( $key, '~' ) . '"[^>]*>.*?</button>~s', '', $html );
        if ( 'empty-caviar-tins' === $key ) {
            $html = preg_replace( '~<section class="planner".*?</section>|<script defer src="@@ASSETS@@/planner.js"></script>~s', '', $html );
            $html = str_replace( 'href="#planner"', 'href="' . $target . '"', $html );
        }
    }
    $payload = public_json( compact( 'updates', 'removed', 'changes', 'email', 'labels' ) );
    $script = '<script id="tc-catalog" type="application/json">' . $payload . '</script>' .
        '<script defer src="' . esc_url( plugins_url( 'front.js', __FILE__ ) . '?ver=' . filemtime( __DIR__ . '/front.js' ) ) . '"></script>';
    return str_replace( '<script defer src="@@ASSETS@@/site.js"', $script . '<script defer src="@@ASSETS@@/site.js"', $html );
}
