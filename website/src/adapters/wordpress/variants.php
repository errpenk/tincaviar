<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

function edited_variants( $records ) {
    $changes = array();
    $stock = 'empty-caviar-tins';
    foreach ( seeds()['variants'] as $variant ) {
        foreach ( array( 'price', 'pack' ) as $key ) {
            $name = $key . '_' . $variant['id'];
            $value = (int) ( $records[ $stock ]['fields'][ $name ]['value'] ?? 0 );
            if ( $value && $value !== seeds()['records'][ $stock ]['fields'][ $name ]['value'] ) {
                $changes[ $variant['size'] ][ $key ] = $value;
            }
        }
    }
    return $changes;
}

function carton_sizes( $changes ) {
    $packs = array();
    foreach ( seeds()['variants'] as $v ) {
        $packs[ $v['size'] ] = $changes[ $v['size'] ]['pack'] ?? seeds()['records']['empty-caviar-tins']['fields'][ 'pack_' . $v['id'] ]['value'];
    }
    return $packs;
}

function format_csv( $records ) {
    $rows = array( "\xEF\xBB\xBFFormato,Lattine per cartone,Ordine minimo in cartoni" );
    foreach ( carton_sizes( edited_variants( $records ) ) as $size => $count ) {
        $rows[] = $size . ',' . $count . ',1';
    }
    return implode( "\r\n", $rows ) . "\r\n";
}

function carton_example( $packs ) {
    $a = $packs['30 g'];
    $b = $packs['100 g'];
    $first = (int) ceil( 450 / $a );
    $second = (int) ceil( 550 / $b );
    $cartons = static function ( $n ) {
        return 1 === $n ? 'un cartone' : $n . ' cartoni';
    };
    $number = static function ( $n ) {
        return number_format( $n, 0, ',', '.' );
    };
    $a *= $first;
    $b *= $second;
    return 'Se ti occorrono 450 lattine da 30 g e 550 da 100 g, ordina ' . $cartons( $first ) . ' del primo formato e ' .
        $cartons( $second ) . ' del secondo. Riceverai ' . $number( $a ) . ' lattine da 30 g e ' .
        $number( $b ) . ' da 100 g. In totale sono ' . $number( $a + $b ) . ' lattine in ' . $cartons( $first + $second ) .
        ', con una scorta di ' . $number( $a - 450 ) . ' da 30 g e ' . $number( $b - 550 ) . ' da 100 g.';
}

// Only complete, unchanged text nodes follow the stock figures. In particular,
// the 125 g and 200 g reference packs are independent of the standard formats.
function carton_copy( $html, $changed ) {
    $defaults = carton_sizes( array() );
    $packs = $changed + $defaults;
    $replace = array( '@@ASSETS@@/downloads/tincaviar-formats.csv' => '@@HOME@@/downloads/tincaviar-formats.csv' );
    $copy = array();
    $small = array( '10 g', '20 g', '30 g', '50 g' );
    $split = array_intersect( $small, array_keys( $changed ) );
    $tins = static function ( $n ) { return 1 === $n ? '1 lattina' : $n . ' lattine'; };
    $pieces = static function ( $n ) { return 1 === $n ? '1 pezzo' : $n . ' pezzi'; };
    $groups = $phrases = $lines = array();
    foreach ( $small as $size ) {
        $groups[ $packs[ $size ] ][] = $size;
    }
    foreach ( $groups as $n => $sizes ) {
        $last = array_pop( $sizes );
        $list = $sizes ? implode( ', ', $sizes ) . ' o ' . $last : $last;
        $phrases[] = $tins( $n ) . ' da ' . $list;
        $lines[] = $pieces( $n ) . ' per cartone ' . ( $sizes ? 'nei formati' : 'nel formato' ) . ' da ' . $list . '.';
    }
    if ( $split || isset( $changed['1 kg'] ) ) {
        $intro = 'Per le lattine vuote standard puoi ordinare anche un solo cartone per formato. ';
        $copy[ $intro . 'Per i formati da 10 g, 20 g, 30 g e 50 g ogni cartone contiene 500 lattine. Per il formato da 1 kg ne contiene 36.' ] =
            $intro . 'Un cartone contiene ' . implode( ', oppure ', $phrases ) . '. Per il formato da 1 kg ne contiene ' . $packs['1 kg'] . '.';
    }
    if ( $split || isset( $changed['100 g'] ) ) {
        $intro = 'Per le lattine vuote standard il minimo è un cartone per formato. Un cartone contiene ';
        $copy[ $intro . '500 lattine da 10, 20, 30 o 50 g, oppure 300 da 100 g.' ] =
            $intro . implode( ', oppure ', $phrases ) . ', oppure ' . $tins( $packs['100 g'] ) . ' da 100 g.';
    }
    if ( isset( $changed['10 g'] ) ) {
        $copy['Per il formato da 10 g, un cartone contiene 500 lattine. Per i formati speciali il catalogo indica'] =
            'Per il formato da 10 g, un cartone contiene ' . $tins( $packs['10 g'] ) . '. Per i formati speciali il catalogo indica';
    }
    if ( $split ) {
        $replace['<li>500 pezzi per cartone nei formati da 10 g, 20 g, 30 g e 50 g.</li>'] =
            '<li>' . implode( '</li><li>', $lines ) . '</li>';
    }
    foreach ( array_diff( array_keys( $changed ), $small ) as $size ) {
        $suffix = ' per cartone nel formato da ' . $size . '.';
        $copy[ $pieces( $defaults[ $size ] ) . $suffix ] = $pieces( $packs[ $size ] ) . $suffix;
    }
    if ( isset( $changed['30 g'] ) || isset( $changed['100 g'] ) ) {
        $guide = seeds()['records']['blog/caviar-tin-sizes'];
        $copy[ $guide['summary'] ] = 'Un cartone contiene ' . $tins( $packs['30 g'] ) . ' da 30 g oppure ' .
            $tins( $packs['100 g'] ) . ' da 100 g. Se ordini più formati, calcola i cartoni per ciascuno e poi somma i risultati.';
        if ( preg_match( '~<p>(Se ti occorrono 450 lattine da 30 g e 550 da 100 g,[^<]+)</p>~', $guide['body'], $example ) ) {
            $copy[ $example[1] ] = carton_example( $packs );
        }
    }
    foreach ( $copy as $before => $after ) {
        $replace[ '>' . $before . '<' ] = '>' . $after . '<';
        $replace[ '>' . $before . ' <' ] = '>' . $after . ' <';
        $replace[ '"' . $before . '"' ] = '"' . $after . '"';
    }
    return strtr( $html, $replace );
}

function apply_variants( $html, $changes ) {
    $packs = array();
    foreach ( seeds()['variants'] as $v ) {
        $size = $v['size'];
        if ( empty( $changes[ $size ] ) ) {
            continue;
        }
        $change = $changes[ $size ];
        $html = preg_replace_callback( '~<(?:input|option) [^>]*data-variant="' . $v['storeId'] . '"[^>]*>~', static function ( $m ) use ( $change ) {
            $tag = $m[0];
            foreach ( array( 'cents' => 'price', 'count' => 'pack', 'pack' => 'pack' ) as $attr => $key ) {
                if ( isset( $change[ $key ] ) ) {
                    $tag = preg_replace( '~data-' . $attr . '="[0-9]+"~', 'data-' . $attr . '="' . $change[ $key ] . '"', $tag );
                }
            }
            return $tag;
        }, $html );
        if ( isset( $change['pack'] ) ) {
            $packs[ $size ] = $change['pack'];
            $html = preg_replace( '~(<tr data-format="' . $size . '">[^<]*<th[^>]*>[^<]*</th><td>[^<]*</td><td>)\d+(</td></tr>)~', '${1}' . $change['pack'] . '$2', $html );
        }
    }
    return $packs ? carton_copy( $html, $packs ) : $html;
}
