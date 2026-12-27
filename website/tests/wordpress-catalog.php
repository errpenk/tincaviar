<?php
// Run with 'wp eval-file tests/wordpress-catalog.php' on a test installation.
// Exercise only in-memory copies of the packaged catalog.
defined( 'ABSPATH' ) || exit;

function tc_catalog_check( $ok, $subject ) {
    if ( ! $ok ) {
        throw new RuntimeException( $subject );
    }
}

$base = TinCaviar\seeds()['records'];
$choices = array( 'custom' => 'custom-caviar-tins', 'empty' => 'empty-caviar-tins', 'gift' => 'caviar-gift-boxes' );
for ( $mask = 0; $mask < 8; $mask++ ) {
    $rows = $base;
    foreach ( array_values( $choices ) as $index => $slug ) {
        if ( $mask & ( 1 << $index ) ) {
            unset( $rows[ $slug ] );
        }
    }
    $html = TinCaviar\render_page( $rows['caviar-tins'], $rows );
    $home = TinCaviar\render_page( $rows['@home'], $rows );
    $first = '';
    foreach ( $choices as $model => $slug ) {
        $visible = isset( $rows[ $slug ] );
        tc_catalog_check( $visible === ( false !== strpos( $html, 'data-choice="' . $model . '"' ) ), 'Selector: ' . $slug );
        if ( ! $visible ) {
            tc_catalog_check( false === strpos( $home, 'data-quote="' . $slug . '"' ), 'Retired homepage inquiry: ' . $slug );
        } elseif ( ! $first ) {
            $first = $model;
        }
    }
    if ( $first ) {
        tc_catalog_check( false !== strpos( $html, 'class="model-view" data-model="' . $first . '"' ), 'First model: ' . $first );
        tc_catalog_check( preg_match( '~data-detail href="[^"]*/' . $choices[ $first ] . '/"~', $html ), 'First product link: ' . $first );
    } else {
        tc_catalog_check( false === strpos( $html, 'id="products"' ) && false === strpos( $html, 'caviar-tins/#products' ), 'Empty selector' );
    }
}
echo "All eight packaging selector states OK\n";

$rows = $base;
$subtitles = 0;
$models = 0;
$defaults = TinCaviar\record_defaults( (object) array( 'ID' => 0, 'post_type' => 'tc_product' ) );
foreach ( array( 'viewer_instructions', 'viewer_note' ) as $id ) {
    $field = $defaults['fields'][ $id ] ?? array();
    tc_catalog_check( 'textarea' === ( $field['kind'] ?? null ) && '' === $field['value'], 'New product field: ' . $id );
}
foreach ( $base as $slug => $row ) {
    if ( 'product' !== $row['type'] ) {
        continue;
    }
    if ( isset( $row['subtitle'] ) ) {
        $subtitles++;
        $rows[ $slug ]['subtitle'] = 'Scelta & ' . $slug;
        $detail = TinCaviar\render_page( $rows[ $slug ], $rows );
        $safe = esc_html( $rows[ $slug ]['subtitle'] );
        tc_catalog_check( false !== strpos( $detail, '</h1><p>' . $safe . '</p>' ), 'Detail subtitle: ' . $slug );
        $catalogs = TinCaviar\seeds()['collections'];
        $catalog = in_array( $slug, $catalogs['machines-accessories'], true ) ? 'machines-accessories' : 'caviar-tins';
        $listing = TinCaviar\render_page( $rows[ $catalog ], $rows );
        tc_catalog_check( false !== strpos( $listing, '</h3><span>' . $safe . '</span>' ), 'Card subtitle: ' . $slug );
    }
    $models++;
    $new = array(
        'slug' => 'new-item', 'name' => 'Nuovo & diverso', 'model' => $row['model'],
        'cover' => 'https://example.org/new.jpg',
    );
    $viewer = TinCaviar\catalog_viewer( $new );
    tc_catalog_check( false !== strpos( $viewer, 'data-mesh="' . $new['model'] . '"' ) &&
        false !== strpos( $viewer, 'id="showroom"' ) && false !== strpos( $viewer, 'href="#gallery-top"' ) &&
        false !== strpos( $viewer, 'data-quote="new-item"' ) && false !== strpos( $viewer, 'Nuovo &amp; diverso a 360°' ),
        'Reused controls: ' . $slug );
    tc_catalog_check( false === strpos( $viewer, 'data-notes=' ) &&
        false === strpos( $viewer, esc_html( $row['name'] ) ) && false !== strpos( $viewer, '<p data-instructions>Trascina il modello' ),
        'Source-specific text on new product: ' . $slug );
    $new += $defaults;
    tc_catalog_check( $viewer === TinCaviar\catalog_viewer( $new ), 'Empty viewer fields: ' . $slug );
    $new['fields']['viewer_instructions']['value'] = 'Misura & ruota';
    $new['fields']['viewer_note']['value'] = 'Quanto costa il modello "A" & B?';
    $custom = TinCaviar\catalog_viewer( $new );
    tc_catalog_check( false !== strpos( $custom, '<p data-instructions>Misura &amp; ruota</p>' ) &&
        false !== strpos( $custom, 'data-quote="new-item" data-notes="Quanto costa il modello &quot;A&quot; &amp; B?"' ),
        'Custom viewer instructions and inquiry note: ' . $slug );
}
tc_catalog_check( 16 === $subtitles && 31 === $models, 'Expected legacy subtitles and reusable models' );
echo "$subtitles edited subtitles and $models reusable viewers OK\n";
